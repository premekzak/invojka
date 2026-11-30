import type { ReactNode } from 'react'
import { Logo, WORDMARK } from '@/ui/Logo'
import { cn } from '@/ui/primitives'
import { TEASER } from './compareData'
import { CompareTable } from './CompareTable'
import { ConsentBanner } from './Consent'
import { CLOSING, DRIVES, DRIVES_ABOVE, DRIVES_BELOW, FILES, INSTALL, INVOICE_CAPTIONS, STATS, type Caption, type FeatureText } from './content'
import { Faq } from './Faq'
import { HEADLINE, useAdvantage } from './Hero'
import { tr } from './locale'
import chromeLogo from './logos/chrome.svg'
import edgeLogo from './logos/edge.svg'
import { Browser, COMPARE_TEASER, CompareButton, DemoLink, DownloadLink, focus, Footer, useScrollDepth } from './Page'
import { FilesScene, useFilesScene } from './scenes/Files'
import { InstallScene, useInstallScene } from './scenes/Install'
import { InvoiceStepsScene, useInvoiceStepsScene } from './scenes/InvoiceSteps'
import { StatsScene, useStatsScene } from './scenes/Stats'
import { cz } from './text'

/* The second design of the page, shown with ?v=2 (the owner, 2026-11-29: "větší claimy nadpisy, minimalističtější
   design, animace by zůstaly"). What differs from Page.tsx:

   - One white page from top to bottom: no tinted bands and no accent block. Sections are told apart by space alone.
   - Every section is one centred column: a very large claim, one sentence, the scene, and the scene's parts in a row
     under it. Nothing sits beside anything else.
   - The scenes, their texts (content.ts), the FAQ, the footer, the download and demo links and the measured events are
     the same as in the original. docs/website.md#two-designs. */

const column = 'mx-auto w-full max-w-5xl px-4 sm:px-8'
/** A claim: the display face, very large, tight. The face is condensed, so it is tracked in only a little. */
const claim = 'font-display font-semibold leading-none tracking-[-0.01em] text-balance'
const frame = 'min-w-0 overflow-hidden rounded-2xl ring-1 ring-rule'

/**
 * The parts of a scene in a row under it: a line above each, drawn stronger over the part that is playing. Choosing one
 * jumps there. The current part is also said by weight and ink, not by the line's colour alone.
 */
function Parts({ captions, phase, onPhase }: { captions: Caption[]; phase: number; onPhase: (phase: number) => void }) {
  return (
    <ol className="grid gap-x-8 gap-y-4 text-left sm:grid-cols-3">
      {captions.map((c, i) => (
        <li key={c.title}>
          <button type="button" aria-current={i === phase ? 'step' : undefined} onClick={() => onPhase(i)}
            className={cn('block w-full space-y-1 rounded-b-lg border-t-2 pt-3 pb-1 text-left transition-colors', focus,
              i === phase ? 'border-link' : 'border-rule hover:border-line-strong')}>
            <span className={cn('block text-base', i === phase ? 'font-semibold text-fg' : 'font-medium text-fg-muted')}>{cz(c.title)}</span>
            <span className="block max-w-hint text-sm text-fg-muted">{cz(c.text)}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}

/** The top: the claim, the changing advantage under it, the download, then the invoice scene across the column. */
function Top() {
  const scene = useInvoiceStepsScene()
  const { i, text, first } = useAdvantage()
  return (
    <section className={cn(column, 'flex flex-col items-center gap-10 pt-10 pb-24 text-center sm:pt-16 sm:pb-32')}>
      <h1 className={cn(claim, 'text-6xl sm:text-7xl lg:text-8xl')}>
        {HEADLINE}
        {/* Screen readers get one advantage; the captions say the rest. */}
        <span className="sr-only"> {first}</span>
        {/* Room for two lines on a phone is kept, so what follows doesn't jump. */}
        <span aria-hidden="true" className="mt-4 block min-h-[2.4em] text-2xl leading-[1.2] tracking-normal sm:min-h-[1.2em] sm:text-4xl">
          <span key={i} className="hero-swap">{cz(text)}</span>
        </span>
      </h1>
      <div className="flex flex-col items-center gap-2">
        <DownloadLink large place="masthead" />
        <p className="text-sm text-fg-muted">
          {tr('Pro', 'For')} <Browser logo={chromeLogo} name="Chrome" /> {tr('a', 'and')}{' '}<Browser logo={edgeLogo} name="Edge" /> {tr('na počítači. Bez registrace.', 'on a computer. No sign-up.')}
        </p>
        <DemoLink place="masthead" className="text-link" />
      </div>
      <div ref={scene.ref} className="w-full space-y-6">
        <div className={frame}><InvoiceStepsScene scene={scene} maxScale={1.25} /></div>
        <Parts captions={INVOICE_CAPTIONS} phase={scene.state.phase} onPhase={scene.goTo} />
      </div>
    </section>
  )
}

/** One feature: the claim, one sentence, the scene, its parts. `children` is the scene; `after` goes under the parts. */
function Feature({ text, phase, onPhase, children, after }: { text: FeatureText; phase: number; onPhase: (phase: number) => void; children: ReactNode; after?: ReactNode }) {
  return (
    <div className={cn(column, 'flex flex-col items-center gap-10 py-24 text-center sm:py-32')}>
      <div className="space-y-5">
        <h2 className={cn(claim, 'text-5xl sm:text-6xl lg:text-7xl')}>{cz(text.claim)}</h2>
        <p className="mx-auto max-w-[34rem] text-lg text-balance text-fg-muted sm:text-xl">{cz(text.lead)}</p>
      </div>
      {/* The scenes are drawn 720 px wide and are not enlarged here. */}
      <div className="w-full max-w-[45rem] space-y-6">
        <div className={frame}>{children}</div>
        <Parts captions={text.captions} phase={phase} onPhase={onPhase} />
      </div>
      {after}
    </div>
  )
}

function InstallFeature() {
  const scene = useInstallScene()
  return <section ref={scene.ref}><Feature text={INSTALL} phase={scene.state.phase} onPhase={scene.goTo}><InstallScene scene={scene} /></Feature></section>
}

function StatsFeature() {
  const scene = useStatsScene()
  return <section ref={scene.ref}><Feature text={STATS} phase={scene.state.phase} onPhase={scene.goTo}><StatsScene scene={scene} /></Feature></section>
}

function FilesFeature() {
  const scene = useFilesScene()
  return (
    <section ref={scene.ref}>
      <Feature text={FILES} phase={scene.state.phase} onPhase={scene.goTo}
        after={
          <div className="flex flex-col items-center gap-3 pt-6">
            <p className="text-sm text-fg-muted">{DRIVES_ABOVE}</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-lg font-semibold">
              {DRIVES.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p className="text-sm text-fg-muted">{DRIVES_BELOW}</p>
          </div>
        }>
        <FilesScene scene={scene} />
      </Feature>
    </section>
  )
}

export function PageV2() {
  useScrollDepth()
  return (
    <div className="flex min-h-screen flex-col text-base">
      <header className={cn(column, 'flex h-16 items-center')}>
        <a href="#" className={cn('flex items-center gap-2 rounded-lg', focus)}>
          <Logo className="size-6" />
          <span className="font-display text-xl font-semibold">{WORDMARK}</span>
        </a>
      </header>

      <main className="flex-1">
        <Top />
        <InstallFeature />
        <StatsFeature />
        <FilesFeature />

        {/* The comparison with the paid services: a few rows of its table and the way to the rest (the owner, 2026-11-30). */}
        <section className={cn(column, 'flex flex-col items-center gap-10 py-24 text-center sm:py-32')}>
          <div className="space-y-5">
            <h2 className={cn(claim, 'text-5xl sm:text-6xl lg:text-7xl')}>{COMPARE_TEASER.title}</h2>
            <p className="mx-auto max-w-[34rem] text-lg text-balance text-fg-muted sm:text-xl">{cz(COMPARE_TEASER.lead)}</p>
          </div>
          <div className="w-full"><CompareTable rows={TEASER} /></div>
          <CompareButton />
        </section>

        <section id="otazky" className={cn(column, 'scroll-mt-4 py-24 sm:py-32')}>
          <Faq headingClass="mb-10 text-center text-5xl leading-none tracking-[-0.01em] sm:text-6xl" />
        </section>

        <section className={cn(column, 'flex flex-col items-center gap-8 pt-24 pb-32 text-center sm:pt-32 sm:pb-40')}>
          <div className="space-y-5">
            <h2 className={cn(claim, 'text-6xl sm:text-7xl lg:text-8xl')}>{cz(CLOSING.claim)}</h2>
            <p className="mx-auto max-w-[34rem] text-lg text-balance text-fg-muted sm:text-xl">{cz(CLOSING.lead)}</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <DownloadLink large place="closing" />
            <p className="text-sm text-fg-muted">{CLOSING.browsers}</p>
            <DemoLink place="closing" className="text-link" />
          </div>
        </section>
      </main>

      <Footer />
      <ConsentBanner />
    </div>
  )
}
