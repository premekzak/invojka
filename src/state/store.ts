import { create } from 'zustand'
import { anonymize } from '@/domain/demo'
import { issuedDocument } from '@/domain/invoice'
import { checkRemoval, checkedChange, fingerprint, sealed } from '@/domain/lock'
import type { Customer, Invoice, Settings } from '@/domain/schema'
import { ConflictError, type StorageAdapter } from '@/storage/adapter'
import { MemoryAdapter } from '@/storage/memory'
import { loadAll, saveFile, writeAgentGuide, type FileKey, type Stamps } from '@/storage/repo'

export type Phase =
  | { kind: 'boot' }
  | { kind: 'noFolder' } // first launch or folder forgotten
  | { kind: 'needsPermission'; folder: string } // remembered folder, one click to reconnect
  | { kind: 'missingFolder'; folder: string } // remembered folder moved, renamed or deleted: pick it at its new place
  | { kind: 'onboarding' } // folder chosen but no settings.json yet
  | { kind: 'ready' }
  | { kind: 'error'; message: string }

export type SaveState = 'saved' | 'pending' | 'saving' | 'conflict' | 'error'

interface State {
  phase: Phase
  adapter: StorageAdapter | undefined
  settings: Settings | undefined
  customers: Customer[]
  invoices: Invoice[]
  stamps: Stamps
  saveState: SaveState
  saveError: string | undefined
  /** When the last change reached the folder, for "Vše uloženo v 18:05". Unset until something is saved. */
  savedAt: number | undefined
  conflictFile: FileKey | undefined
  /** Demo mode: an anonymized in-memory copy is shown; the real folder is never written. */
  demo: boolean
  /** The business open before the current one, so a new business's onboarding can go back to it. */
  previous: StorageAdapter | undefined
  /** The name typed when adding a business, to start its onboarding with. */
  newBusinessName: string | undefined

  setPhase(p: Phase): void
  open(adapter: StorageAdapter, newBusinessName?: string): Promise<void>
  reload(): Promise<void>
  /** Save pending changes, then open another business's folder. Throws 'unsaved' if something couldn't be saved. */
  switchTo(adapter: StorageAdapter, newBusinessName?: string): Promise<void>
  saveSettings(s: Settings): void
  upsertCustomer(c: Customer): void
  removeCustomer(id: string): void
  /**
   * Save an invoice and return it as stored (with its fingerprint). Throws a `LockedError` when it would change an issued
   * document's locked fields without `unlocked` (domain/lock.ts).
   */
  upsertInvoice(i: Invoice, opts?: { unlocked?: boolean }): Invoice
  /**
   * Issue a draft and return it as stored. The number is taken from this business's issued series now, so a screen
   * that waited (for an exchange rate) can't issue with numbers it read earlier. Its PDF is still to be stored.
   */
  issueInvoice(draft: Invoice): Invoice
  /** The PDF of an issued document reached the folder. */
  pdfStored(id: string): void
  /** Delete a draft; throws a `LockedError` for an issued document. */
  removeInvoice(id: string): void
  /** Update several invoices in one save (e.g. filled exchange rates). Never unlocks: one locked change throws and saves none. */
  upsertInvoices(list: Invoice[]): void
  /** For imports: the documents that are already there go through the same lock, new issued ones get their fingerprint. */
  replaceAll(data: { customers: Customer[]; invoices: Invoice[] }): void
  /** Resolve a conflict by overwriting the file on disk with the app's version. */
  forceSave(): Promise<void>
  flush(): Promise<void>
  /** Save pending changes, then switch to an anonymized in-memory copy. `label` names it in the UI. */
  enterDemo(label: string): Promise<void>
  /** Drop the demo copy (and any changes made in it) and reload the real folder. */
  exitDemo(): Promise<void>
}

const SAVE_DELAY = 400
const dirty = new Set<FileKey>()
/** Counts each file's changes: a finished write clears `dirty` only when the file didn't change while it was being written. */
const revision: Record<FileKey, number> = { settings: 0, customers: 0, invoices: 0 }
/** Writes run one after another: the one in progress, with those queued behind it. */
let writing: Promise<void> = Promise.resolve()
/** Goes up whenever the data in memory is replaced (another folder, a reload, the demo), so a write that finishes after belongs to no one. */
let session = 0
let timer: ReturnType<typeof setTimeout> | undefined
let realAdapter: StorageAdapter | undefined

const upsert = <T extends { id: string }>(list: T[], item: T) => {
  const i = list.findIndex((x) => x.id === item.id)
  return i === -1 ? [...list, item] : list.map((x, j) => (j === i ? item : x))
}

export const useStore = create<State>()((set, get) => {
  function schedule(...keys: FileKey[]) {
    keys.forEach((k) => { dirty.add(k); revision[k]++ })
    set({ saveState: 'pending' })
    clearTimeout(timer)
    timer = setTimeout(() => void get().flush(), SAVE_DELAY)
  }

  const dataFor = (key: FileKey) => {
    const s = get()
    return key === 'settings' ? s.settings! : key === 'customers' ? s.customers : s.invoices
  }

  /** Writes every changed file, and again whatever changed meanwhile, until memory and the folder match. */
  async function drain(force: boolean) {
    const { adapter } = get()
    const mine = session
    if (!adapter || dirty.size === 0) return
    set({ saveState: 'saving' })
    while (dirty.size) {
      for (const key of [...dirty]) {
        const written = revision[key]
        try {
          const stamp = await saveFile(adapter, key, dataFor(key), get().stamps[key], force)
          if (session !== mine) return
          set((s) => ({ stamps: { ...s.stamps, [key]: stamp } }))
          // An edit made during the write keeps the file dirty: what reached the folder is the older version.
          if (revision[key] === written) dirty.delete(key)
        } catch (e) {
          if (session !== mine) return
          if (e instanceof ConflictError) return set({ saveState: 'conflict', conflictFile: key })
          return set({ saveState: 'error', saveError: (e as Error).message })
        }
      }
    }
    set({ saveState: 'saved', saveError: undefined, conflictFile: undefined, savedAt: Date.now() })
  }

  /** Queues a save behind the one in progress, so two never write the same file at once; resolves when its own is done. */
  function write(force: boolean) {
    writing = writing.then(() => drain(force))
    return writing
  }

  /** The supplier an issued document keeps (domain/lock.ts). */
  const issuing = () => ({ supplier: get().settings?.supplier })

  return {
    phase: { kind: 'boot' },
    adapter: undefined,
    settings: undefined,
    customers: [],
    invoices: [],
    stamps: {},
    saveState: 'saved',
    saveError: undefined,
    savedAt: undefined,
    conflictFile: undefined,
    demo: false,
    previous: undefined,
    newBusinessName: undefined,

    setPhase: (phase) => set({ phase }),

    async open(adapter, newBusinessName) {
      const { adapter: before, demo } = get()
      session++
      set({ adapter, demo: false, previous: demo ? realAdapter : before, newBusinessName })
      realAdapter = undefined
      await get().reload()
    },

    async switchTo(adapter, newBusinessName) {
      if (get().demo) throw new Error('demo')
      await get().flush()
      if (dirty.size || get().saveState !== 'saved') throw new Error('unsaved')
      await get().open(adapter, newBusinessName)
    },

    async reload() {
      const { adapter, demo } = get()
      if (!adapter || demo) return
      clearTimeout(timer)
      dirty.clear()
      session++
      try {
        // A moved folder reads as empty, so without this it would start onboarding instead of asking where it went.
        if (adapter.exists && !(await adapter.exists())) {
          if (get().adapter === adapter) set({ phase: { kind: 'missingFolder', folder: adapter.name } })
          return
        }
        const data = await loadAll(adapter)
        // Another folder was opened while this one loaded (e.g. the remembered folder at start-up racing a newer open):
        // its data must not land on top of the newer folder, or edits would be saved into the wrong one.
        if (get().adapter !== adapter) return
        // Issued documents from before fingerprints or supplier snapshots get theirs now, once, and it's saved straight away.
        const invoices = data.invoices.map((i) => sealed(i, data.settings?.supplier))
        session++
        set({ ...data, invoices, saveState: 'saved', savedAt: undefined, conflictFile: undefined, phase: data.settings ? { kind: 'ready' } : { kind: 'onboarding' } })
        if (invoices.some((i, n) => i !== data.invoices[n])) schedule('invoices')
        // Not vital: a folder that refuses it still works, so a failure is only logged.
        if (data.settings) writeAgentGuide(adapter).catch((e) => console.warn('AGENTS.md', e))
      } catch (e) {
        set({ phase: { kind: 'error', message: (e as Error).message } })
      }
    },

    saveSettings(settings) {
      // Documents issued before there were settings (history imported in onboarding) get this supplier.
      const invoices = get().invoices.map((i) => sealed(i, settings.supplier))
      const sealedNow = invoices.some((i, n) => i !== get().invoices[n])
      set(sealedNow ? { settings, invoices } : { settings })
      schedule('settings', ...(sealedNow ? ['invoices' as const] : []))
    },
    upsertCustomer(c) {
      set((s) => ({ customers: upsert(s.customers, c) }))
      schedule('customers')
    },
    removeCustomer(id) {
      set((s) => ({ customers: s.customers.filter((c) => c.id !== id) }))
      schedule('customers')
    },
    upsertInvoice(i, opts) {
      const stored = checkedChange(get().invoices.find((x) => x.id === i.id), i, { ...opts, ...issuing() })
      set((s) => ({ invoices: upsert(s.invoices, stored) }))
      schedule('invoices')
      return stored
    },
    issueInvoice(draft) {
      const { settings, invoices } = get()
      const before = new Map(invoices.map((i) => [i.id, i]))
      const { invoice, moved } = issuedDocument(settings!, invoices, draft)
      const stored = checkedChange(before.get(invoice.id), invoice, issuing())
      const others = moved.map((m) => checkedChange(before.get(m.id), m))
      set((s) => ({ invoices: [stored, ...others].reduce(upsert, s.invoices) }))
      schedule('invoices')
      return stored
    },
    pdfStored(id) {
      if (!get().invoices.find((i) => i.id === id)?.pdfPending) return
      set((s) => ({ invoices: s.invoices.map((i) => (i.id === id ? { ...i, pdfPending: undefined } : i)) }))
      schedule('invoices')
    },
    upsertInvoices(list) {
      if (!list.length) return
      const before = new Map(get().invoices.map((i) => [i.id, i]))
      const byId = new Map(list.filter((i) => before.has(i.id)).map((i) => [i.id, checkedChange(before.get(i.id), i, issuing())]))
      set((s) => ({ invoices: s.invoices.map((i) => byId.get(i.id) ?? i) }))
      schedule('invoices')
    },
    removeInvoice(id) {
      checkRemoval(get().invoices.find((i) => i.id === id))
      set((s) => ({ invoices: s.invoices.filter((i) => i.id !== id) }))
      schedule('invoices')
    },
    replaceAll({ customers, invoices }) {
      const before = new Map(get().invoices.map((i) => [i.id, i]))
      set({ customers, invoices: invoices.map((i) => (before.has(i.id) ? checkedChange(before.get(i.id), i, issuing()) : sealed(i, get().settings?.supplier))) })
      schedule('customers', 'invoices')
    },

    forceSave: () => write(true),
    async flush() {
      clearTimeout(timer)
      if (get().saveState !== 'conflict') await write(false)
    },

    async enterDemo(label) {
      if (get().demo) return
      await get().flush()
      const { adapter, settings, customers, invoices, saveState } = get()
      if (!adapter || !settings) return
      if (dirty.size || saveState !== 'saved') throw new Error('unsaved')
      realAdapter = adapter
      const anon = anonymize({ settings, customers, invoices })
      // Anonymizing rewrites the customer details, so the fingerprints are taken again or every document would look changed.
      const data = { ...anon, invoices: anon.invoices.map((i) => (i.fingerprint ? { ...i, fingerprint: fingerprint(i) } : i)) }
      session++
      set({ ...data, adapter: new MemoryAdapter(label), stamps: {}, demo: true })
    },
    async exitDemo() {
      if (!get().demo || !realAdapter) return
      clearTimeout(timer)
      dirty.clear()
      session++
      set({ adapter: realAdapter, demo: false })
      realAdapter = undefined
      await get().reload()
    },
  }
})

// Don't lose the last keystrokes when the tab closes while a save is pending.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', (e) => {
    if (dirty.size && !useStore.getState().demo) {
      void useStore.getState().flush()
      e.preventDefault()
    }
  })
}
