import { ArrowRight, Download } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Logo, WORDMARK } from '@/ui/Logo'
import { cn } from '@/ui/primitives'
import { track } from './analytics'
import { COUNT, TEASER } from './compareData'
import { CompareTable } from './CompareTable'
import { ConsentBanner } from './Consent'
import { CLOSING, DRIVES, DRIVES_ABOVE, DRIVES_BELOW, FILES, INSTALL, INVOICE_CAPTIONS, STATS } from './content'
import { Faq } from './Faq'
import { Headline } from './Hero'
import { app, COMPARE, LANG, tr } from './locale'
import chromeLogo from './logos/chrome.svg'
import edgeLogo from './logos/edge.svg'
import { FilesScene, useFilesScene } from './scenes/Files'
import { InstallScene, useInstallScene } from './scenes/Install'
import { InvoiceStepsScene, useInvoiceStepsScene } from './scenes/InvoiceSteps'
import { StatsScene, useStatsScene } from './scenes/Stats'
import { cz } from './text'
import { keepVariant } from './variant'

/** Always the newest release (docs/development.md). */
const DOWNLOAD = 'https://github.com/premekzak/invojka/releases/latest/download/invojka.html'
const SOURCE = 'https://github.com/premekzak/invojka'

/** The app on made-up data, on the same domain: the deploy script puts the showcase build into demo/ (docs/website.md).
 *  It opens in the page's language; the app reads ?lang=. Not there on the dev server. */
const DEMO = LANG === 'en' ? '../demo/?lang=en' : 'demo/'

export const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link'
const container = 'mx-auto w-full max-w-6xl px-4 sm:px-8'
/** The masthead and the bar above it get more room, so the scene can be larger. */
const wide = 'mx-auto w-full max-w-7xl px-4 sm:px-8'

/** `inverse`: on the accent-coloured closing block, where the accent button would vanish: the logo's dark pair. */
export function DownloadLink({ large, inverse, place }: { large?: boolean; inverse?: boolean; /** Where on the page, for the measured event. */ place: 'masthead' | 'closing' }) {
  return (
    <a href={DOWNLOAD} download onClick={() => track({ event: 'download_click', place })}
      className={cn('inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors', focus,
        inverse ? 'bg-brand text-brand-fg hover:bg-fg' : 'bg-accent text-accent-fg hover:bg-accent-deep',
        large ? 'h-12 px-6 text-base' : 'h-9 px-4 text-sm leading-label')}>
      <Download aria-hidden="true" className={large ? 'size-5' : 'size-4'} /> {tr('Stáhnout zdarma', "Download for free")}
    </a>
  )
}

/** The comparison section of the home page, in both designs: its words, and the button that leads to the whole table. */
export const COMPARE_TEASER = {
  title: tr('Invojka, Fakturoid, nebo iDoklad?', 'Invojka, Fakturoid or iDoklad?'),
  lead: tr(`Srovnali jsme je v ${COUNT} parametrech a nechali jsme tam i ty, ve kterých Invojka prohrává. Tady jsou čtyři z nich.`,
    `We compared them on ${COUNT} parameters and kept the ones where Invojka loses. Here are four of them.`),
}

/** Dark, so it doesn't pass for the accent download button, which stays the page's main action. */
export function CompareButton() {
  return (
    <a href={COMPARE} className={cn('inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand px-6 text-base font-medium whitespace-nowrap text-brand-fg transition-colors hover:bg-fg', focus)}>
      {tr('Zobrazit celé srovnání', 'See the whole comparison')} <ArrowRight aria-hidden="true" className="size-5" />
    </a>
  )
}

/**
 * A browser's name with its own logo in front, in the line under the masthead's download button. The logos are the
 * companies' official multicolour files, unchanged: a recorded exception to the page's one hue family (docs/website.md).
 * The name carries the meaning, so the image is decorative.
 */
export function Browser({ logo, name }: { logo: string; name: string }) {
  return (
    <span className="inline-flex items-center gap-1 align-bottom whitespace-nowrap">
      <img src={logo} alt="" width={16} height={16} className="size-4" />{name}
    </span>
  )
}

/** The quiet second way in, under a download button: try the app first, with nothing to download. */
export function DemoLink({ place, className }: { place: 'masthead' | 'closing'; className?: string }) {
  return (
    <a href={DEMO} onClick={() => track({ event: 'outbound_click', target: 'demo', place })} className={cn('rounded text-sm underline underline-offset-2', focus, className)}>
      {tr('Nebo si nejdřív vyzkoušejte demo v prohlížeči', 'Or try the demo in your browser first')}
    </a>
  )
}

/**
 * One feature: what it does in words on one side, its scene on the other. The captions are the scene's parts; the
 * current one is marked as the scene plays, and choosing one jumps there.
 */
function Feature({ title, lead, captions, phase, onPhase, flip, children }: {
  title: string; lead: string; captions: { title: string; text: string }[]
  phase: number; onPhase: (phase: number) => void
  /** The scene on the left, so neighbouring features alternate. On phones the scene is always first. */
  flip?: boolean; children: ReactNode
}) {
  return (
    <div className={cn('grid items-center gap-x-12 gap-y-8', flip ? 'lg:grid-cols-[minmax(0,1fr)_22rem]' : 'lg:grid-cols-[22rem_minmax(0,1fr)]')}>
      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="font-display text-3xl leading-tight font-semibold">{cz(title)}</h2>
          <p className="max-w-hint text-base text-fg-muted">{cz(lead)}</p>
        </div>
        <Captions captions={captions} phase={phase} onPhase={onPhase} className="space-y-1" />
      </div>
      <div className={cn('min-w-0 overflow-hidden rounded-2xl ring-1 ring-rule', flip ? 'order-first' : 'max-lg:order-first')}>{children}</div>
    </div>
  )
}

/** The parts of a scene in words: the current one is marked as the scene plays, and choosing one jumps there. */
function Captions({ captions, phase, onPhase, className }: { captions: { title: string; text: string }[]; phase: number; onPhase: (phase: number) => void; className?: string }) {
  return (
    <ol className={className}>
      {captions.map((c, i) => (
        <li key={c.title}>
          <button type="button" aria-current={i === phase ? 'step' : undefined} onClick={() => onPhase(i)}
            className={cn('flex w-full items-start gap-3 rounded-lg p-2 text-left transition-colors hover:bg-surface/60', focus)}>
            <span className={cn('mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors',
              i === phase ? 'bg-accent text-accent-fg' : 'bg-surface text-fg-muted ring-1 ring-rule')}>{i + 1}</span>
            <span className="space-y-0.5">
              <span className={cn('block text-base', i === phase ? 'font-semibold text-fg' : 'font-medium text-fg-muted')}>{cz(c.title)}</span>
              <span className="block max-w-hint text-sm text-fg-muted">{cz(c.text)}</span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}

/**
 * The top of the page (the owner, 2026-11-27): the product itself as the masthead. The invoice scene, a little larger
 * than in a feature, sits on the right of a tinted band; on the left the headline with the changing advantage, the
 * scene's three captions and the download button, so all of it is above the fold and the page's own button stands away
 * from the buttons inside the scene. The band is tinted so that the headline does not run into the scene, which is
 * drawn on the page colour. On a narrow screen: headline, scene, captions, button.
 */
function Masthead() {
  const scene = useInvoiceStepsScene()
  return (
    <section ref={scene.ref} className={cn(wide, 'grid items-start gap-x-12 gap-y-6 pt-6 pb-14 sm:pb-16 lg:grid-cols-[21rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]')}>
      <Headline />
      <div className="min-w-0 overflow-hidden rounded-2xl ring-1 ring-rule lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <InvoiceStepsScene scene={scene} maxScale={1.25} />
      </div>
      <div className="space-y-6 lg:col-start-1 lg:row-start-2">
        <Captions className="space-y-1" phase={scene.state.phase} onPhase={scene.goTo}
          captions={INVOICE_CAPTIONS} />
        <div className="flex flex-col items-start gap-2 pl-2">
          <DownloadLink large place="masthead" />
          <p className="text-sm text-fg-muted">
            {tr('Pro', 'For')} <Browser logo={chromeLogo} name="Chrome" /> {tr('a', 'and')}{' '}<Browser logo={edgeLogo} name="Edge" /> {tr('na počítači. Bez registrace.', 'on a computer. No sign-up.')}
          </p>
          <DemoLink place="masthead" className="text-link" />
        </div>
      </div>
    </section>
  )
}

function InstallFeature() {
  const scene = useInstallScene()
  return (
    <div ref={scene.ref}>
      <Feature flip
        title={INSTALL.title} lead={INSTALL.lead} captions={INSTALL.captions}
        phase={scene.state.phase} onPhase={scene.goTo}>
        <InstallScene scene={scene} />
      </Feature>
    </div>
  )
}

function StatsFeature() {
  const scene = useStatsScene()
  return (
    <div ref={scene.ref}>
      <Feature
        title={STATS.title} lead={STATS.lead} captions={STATS.captions}
        phase={scene.state.phase} onPhase={scene.goTo}>
        <StatsScene scene={scene} />
      </Feature>
    </div>
  )
}

function FilesFeature() {
  const scene = useFilesScene()
  return (
    <div ref={scene.ref}>
      <Feature flip
        title={FILES.title} lead={FILES.lead} captions={FILES.captions}
        phase={scene.state.phase} onPhase={scene.goTo}>
        <FilesScene scene={scene} />
      </Feature>
    </div>
  )
}

/** How far down the page the visitor got, measured once per quarter. */
export function useScrollDepth() {
  useEffect(() => {
    const marks = [25, 50, 75, 100] as const
    let reached = 0
    const check = () => {
      const room = document.documentElement.scrollHeight - innerHeight
      const percent = room <= 0 ? 100 : (scrollY / room) * 100
      while (reached < marks.length && percent >= marks[reached] - 1) track({ event: 'scroll_depth', percent: marks[reached++] })
    }
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [])
}

/** The foot of the page, the same in both designs. `other`: this page in the other language. `compare`: the comparison
 *  page, left out on that page itself. No link to the measuring question: the owner took it out (2026-11-29). */
export function Footer({ other = LANG === 'en' ? '../' : 'en/', compare = COMPARE }: { other?: string; compare?: string | null }) {
  return (
    <footer className="scheme-footer">
      <div className={cn(container, 'flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-sm text-footer-muted')}>
        <div className="flex items-center gap-2">
          <Logo className="size-5" />
          <span className="font-display text-lg font-semibold text-footer-fg">{WORDMARK}</span>
          <span>{app.app.footerNote}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {/* The other language: the Czech page is the site's root, the English one is in en/. It keeps the design (variant.ts). */}
          <a href={keepVariant(other)} lang={LANG === 'en' ? 'cs' : 'en'} className={cn('rounded text-link underline underline-offset-2', focus)}>{LANG === 'en' ? 'Česky' : 'English'}</a>
          {compare && <a href={compare} className={cn('rounded text-link underline underline-offset-2', focus)}>{tr('Srovnání s Fakturoidem a iDokladem', 'Compared with Fakturoid and iDoklad')}</a>}
          <a href={SOURCE} onClick={() => track({ event: 'outbound_click', target: 'github' })} className={cn('rounded text-link underline underline-offset-2', focus)}>{tr('Zdrojový kód na GitHubu', "Source code on GitHub")}</a>
        </div>
      </div>
    </footer>
  )
}

export function Page() {
  useScrollDepth()
  return (
    <div className="flex min-h-screen flex-col text-base">
      <div className="bg-tint">
        {/* Only the logo: a download button and a link here competed with the buttons inside the masthead's scene (the owner, 2026-11-27). */}
        <header className={cn(wide, 'flex h-16 items-center')}>
          <a href="#" className={cn('flex items-center gap-2 rounded-lg', focus)}>
            <Logo className="size-6" />
            <span className="font-display text-xl font-semibold">{WORDMARK}</span>
          </a>
        </header>
      </div>

      <main className="flex-1">
        <div className="bg-tint"><Masthead /></div>

        <section className="py-16 sm:py-20">
          <div className={container}><InstallFeature /></div>
        </section>

        <section className="bg-tint py-16 sm:py-20">
          <div className={container}><StatsFeature /></div>
        </section>

        <section className="py-16 sm:py-20">
          <div className={cn(container, 'space-y-12')}>
            <FilesFeature />
            {/* The drives a data folder can live on. Names in words for now; their logos are the owner's open question (docs/website.md). */}
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="text-sm text-fg-muted">{DRIVES_ABOVE}</p>
              <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-lg font-semibold">
                {DRIVES.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className="text-sm text-fg-muted">{DRIVES_BELOW}</p>
            </div>
          </div>
        </section>

        {/* The comparison with the paid services: a few rows of its table and the way to the rest (the owner, 2026-11-30). */}
        <section className="bg-tint py-16 sm:py-20">
          <div className={cn(container, 'space-y-8')}>
            <div className="space-y-3">
              <h2 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">{COMPARE_TEASER.title}</h2>
              <p className="max-w-prose text-lg text-fg-muted">{cz(COMPARE_TEASER.lead)}</p>
            </div>
            <div className="rounded-2xl bg-surface px-4 py-2 sm:px-6"><CompareTable rows={TEASER} /></div>
            <CompareButton />
          </div>
        </section>

        <section id="otazky" className="scroll-mt-4 py-16 sm:py-20">
          <div className={container}><Faq /></div>
        </section>

        {/* The closing block: the one strong area of the page, in the accent itself. */}
        <section className="bg-accent py-16 text-accent-fg sm:py-20">
          <div className={cn(container, 'flex flex-col items-center gap-5 text-center')}>
            <h2 className="font-display text-3xl leading-tight font-semibold text-accent-fg sm:text-4xl">{CLOSING.title}</h2>
            <p className="max-w-hint text-lg">{CLOSING.lead}</p>
            <div className="flex flex-col items-center gap-2">
              <DownloadLink large inverse place="closing" />
              <p className="text-sm">{CLOSING.browsers}</p>
              <DemoLink place="closing" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ConsentBanner />
    </div>
  )
}
