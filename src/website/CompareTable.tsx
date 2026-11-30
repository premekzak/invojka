import { Check, CircleHelp, Minus, X } from 'lucide-react'
import { cn } from '@/ui/primitives'
import type { Cell, Mark, Row } from './compareData'
import { tr } from './locale'
import { cz } from './text'

/* The table of the comparison: on the comparison page one per group, on the home page a few rows as a taste
   (TEASER in compareData.ts). A real table on a computer; on a phone each parameter becomes a block with the three
   services under each other. Invojka's column is on tint, so the table needs a white ground. */

const SERVICES = ['Invojka', 'Fakturoid', 'iDoklad'] as const

const WORDS: Record<Mark, string> = {
  yes: tr('Ano', 'Yes'),
  part: tr('Částečně', 'Partly'),
  no: tr('Ne', 'No'),
  unknown: tr('Nedohledali jsme', 'We could not find it'),
}
const ICONS = { yes: Check, part: Minus, no: X, unknown: CircleHelp }

/** One answer: a mark that is told apart by its shape, and the words. A mark without a text of its own shows its word. */
function Answer({ cell }: { cell: Cell }) {
  const Icon = ICONS[cell.mark]
  return (
    <span className="flex items-start gap-2">
      <Icon aria-hidden="true" className={cn('mt-0.5 size-4 shrink-0', cell.mark === 'yes' ? 'text-fg' : 'text-fg-muted')} strokeWidth={cell.mark === 'yes' ? 3 : 2} />
      <span className={cell.mark === 'unknown' || cell.mark === 'no' ? 'text-fg-muted' : undefined}>
        {cell.text ? <><span className="sr-only">{WORDS[cell.mark]}: </span>{cz(cell.text)}</> : WORDS[cell.mark]}
      </span>
    </span>
  )
}

export function CompareTable({ rows }: { rows: Row[] }) {
  return (
    <table className="w-full table-fixed border-collapse text-left text-sm max-md:block">
      <thead className="max-md:sr-only">
        <tr className="border-b border-line-strong/40">
          <th scope="col" className="w-[22%] py-3 pr-4 font-medium text-fg-muted">{tr('Parametr', 'Parameter')}</th>
          {SERVICES.map((s, i) => <th key={s} scope="col" className={cn('px-4 py-3 text-base font-semibold', i === 0 && 'bg-tint')}>{s}</th>)}
        </tr>
      </thead>
      <tbody className="max-md:block">
        {rows.map((r) => (
          <tr key={r.what} className="border-b border-rule align-top max-md:block max-md:py-4">
            <th scope="row" className="py-3 pr-4 text-base font-semibold max-md:block max-md:pt-0 max-md:pb-2">{cz(r.what)}</th>
            {[r.invojka, r.fakturoid, r.idoklad].map((cell, i) => (
              <td key={SERVICES[i]} className={cn('px-4 py-3 max-md:grid max-md:grid-cols-[5.5rem_minmax(0,1fr)] max-md:gap-3 max-md:rounded-lg max-md:px-2 max-md:py-1.5', i === 0 && 'bg-tint')}>
                {/* On a phone the column headings are gone, so each answer names its service. */}
                <span aria-hidden="true" className="font-medium md:hidden">{SERVICES[i]}</span>
                <Answer cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
