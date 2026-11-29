import { Check, CircleHelp, Minus, X } from 'lucide-react'
import { Logo, WORDMARK } from '@/ui/Logo'
import { cn } from '@/ui/primitives'
import { CHECKED, GROUPS, SOURCES, VERDICT, type Cell, type Mark } from './compareData'
import { ConsentBanner } from './Consent'
import { LANG, tr } from './locale'
import { DownloadLink, focus, Footer, useScrollDepth } from './Page'
import { cz } from './text'
import { keepVariant } from './variant'

/* The comparison page (website/srovnani, website/en/comparison): Invojka beside Fakturoid and iDoklad, parameter by
   parameter. What it says is in compareData.ts, with the rules that keep it honest. It is drawn like the second design
   of the home page: one white page, a large claim, nothing decorative. A real table on a computer; on a phone each
   parameter becomes a block with the three services under each other. */

const column = 'mx-auto w-full max-w-6xl px-4 sm:px-8'
const claim = 'font-display font-semibold leading-none tracking-[-0.01em] text-balance'
const link = cn('rounded text-link underline underline-offset-2', focus)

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

function Verdict({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-2xl leading-tight font-semibold">{cz(title)}</h2>
      <ul className="space-y-2 text-base">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-link" strokeWidth={3} />{cz(p)}</li>
        ))}
      </ul>
    </div>
  )
}

export function ComparePage() {
  useScrollDepth()
  const count = GROUPS.reduce((n, g) => n + g.rows.length, 0)
  return (
    <div className="flex min-h-screen flex-col text-base">
      <header className={cn(column, 'flex h-16 items-center')}>
        <a href={keepVariant('../')} className={cn('flex items-center gap-2 rounded-lg', focus)}>
          <Logo className="size-6" />
          <span className="font-display text-xl font-semibold">{WORDMARK}</span>
        </a>
      </header>

      <main className="flex-1">
        <section className={cn(column, 'space-y-6 pt-10 pb-16 sm:pt-16')}>
          <h1 className={cn(claim, 'text-5xl sm:text-6xl lg:text-7xl')}>{tr('Invojka, Fakturoid, iDoklad. Poctivé srovnání.', 'Invojka, Fakturoid, iDoklad. An honest comparison.')}</h1>
          <p className="max-w-prose text-lg text-fg-muted sm:text-xl">
            {cz(tr(`${count} parametrů, i ty, ve kterých Invojka prohrává. Údaje o Fakturoidu a iDokladu jsou z jejich vlastních webů, naposledy ověřené ${CHECKED}.`,
              `${count} parameters, including those where Invojka loses. The facts about Fakturoid and iDoklad come from their own websites, last checked on ${CHECKED}.`))}
          </p>
        </section>

        <section className={cn(column, 'grid gap-x-16 gap-y-10 pb-20 md:grid-cols-2')}>
          <Verdict {...VERDICT.invojka} />
          <Verdict {...VERDICT.others} />
        </section>

        <section className={cn(column, 'space-y-16 pb-24')}>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-fg-muted">
            <li className="flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-fg" strokeWidth={3} />{tr('má', 'has it')}</li>
            <li className="flex items-center gap-2"><Minus aria-hidden="true" className="size-4" />{tr('s omezením, ručně nebo jen v placeném tarifu', 'with a limit, by hand, or in a paid plan only')}</li>
            <li className="flex items-center gap-2"><X aria-hidden="true" className="size-4" />{tr('nemá', 'does not have it')}</li>
            <li className="flex items-center gap-2"><CircleHelp aria-hidden="true" className="size-4" />{tr('na webu služby jsme to nedohledali', "we could not find it on the service's website")}</li>
          </ul>

          {GROUPS.map((g) => (
            <div key={g.title} className="space-y-4">
              <h2 className="font-display text-3xl leading-tight font-semibold">{g.title}</h2>
              <table className="w-full table-fixed border-collapse text-left text-sm max-md:block">
                <thead className="max-md:sr-only">
                  <tr className="border-b border-line-strong/40">
                    <th scope="col" className="w-[22%] py-3 pr-4 font-medium text-fg-muted">{tr('Parametr', 'Parameter')}</th>
                    {SERVICES.map((s, i) => <th key={s} scope="col" className={cn('px-4 py-3 text-base font-semibold', i === 0 && 'bg-tint')}>{s}</th>)}
                  </tr>
                </thead>
                <tbody className="max-md:block">
                  {g.rows.map((r) => (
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
            </div>
          ))}
        </section>

        <section className={cn(column, 'space-y-4 pb-24 text-sm text-fg-muted')}>
          <h2 className="font-display text-2xl leading-tight font-semibold text-fg">{tr('Odkud to víme', 'How we know')}</h2>
          <p className="max-w-prose text-base">
            {cz(tr(`O Fakturoidu a iDokladu píšeme jen to, co o sobě samy uvádějí na veřejných stránkách, jak jsme je četli ${CHECKED}. Ceny a tarify se mění, před rozhodnutím si je ověřte u nich. Co jsme na jejich stránkách nenašli, označujeme jako nedohledané, místo abychom hádali; neznamená to, že to služba neumí. Sloupec Invojky popisuje, co aplikace umí dnes.`,
              `About Fakturoid and iDoklad we write only what they say about themselves on their public pages, as we read them on ${CHECKED}. Prices and plans change, so check with them before you decide. What we did not find on their pages is marked as not found instead of guessed; it does not mean the service cannot do it. Invojka's column describes what the app does today.`))}
          </p>
          <ul className="space-y-1 text-base">
            {SOURCES.map((s) => (
              <li key={s.name}>
                <span className="font-medium text-fg">{s.name}:</span>{' '}
                {s.links.map((l, i) => <span key={l.href}>{i > 0 && ', '}<a href={l.href} rel="noopener nofollow" className={link}>{l.label}</a></span>)}
              </li>
            ))}
          </ul>
          <p className="max-w-prose text-base">
            {cz(tr('Našli jste chybu nebo se něco změnilo? ', 'Found a mistake, or has something changed? '))}
            <a href="https://github.com/premekzak/invojka/issues" className={link}>{tr('Napište nám na GitHubu', 'Tell us on GitHub')}</a>
            {cz(tr(' a opravíme to. Fakturoid a iDoklad jsou značky svých vlastníků; Invojka s nimi není nijak spojená.', ' and we will put it right. Fakturoid and iDoklad are trademarks of their owners; Invojka is not connected with them in any way.'))}
          </p>
        </section>

        <section className={cn(column, 'flex flex-col items-center gap-8 pt-8 pb-32 text-center')}>
          <h2 className={cn(claim, 'text-5xl sm:text-6xl')}>{tr('Vyzkoušejte Invojku.', 'Try Invojka.')}</h2>
          <div className="flex flex-col items-center gap-2">
            <DownloadLink large place="closing" />
            <p className="text-sm text-fg-muted">{tr('Pro Chrome a Edge na počítači.', 'For Chrome and Edge on a computer.')}</p>
            <a href={keepVariant('../')} className={cn(link, 'text-sm')}>{tr('Nebo se nejdřív podívejte, jak funguje', 'Or first see how it works')}</a>
          </div>
        </section>
      </main>

      <Footer other={LANG === 'en' ? '../../srovnani/' : '../en/comparison/'} compare={null} />
      <ConsentBanner />
    </div>
  )
}
