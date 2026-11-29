import { useEffect, useState } from 'react'
import { tr } from './locale'
import { cz } from './text'

/* The headline of the page: a fixed sentence, and under it the advantages taking turns in the colour of links.
   Tried and turned down by the owner on 2026-11-27, so don't bring them back: a marker stroke under the sentence, the
   sentence in a stamp frame, a receipt strip, a dark label, a small rectangular stamp and a round seal. A spot colour
   outside the scheme (blue, petrol, raspberry, emerald, violet) was tried the same day and put off: "zatím to necháme
   bez doplňkové barvy". */

/** What Invojka gives, one at a time. Short: two lines at most in the masthead's left column. */
const ADVANTAGES = [
  tr('Data zůstávají ve vašem počítači.', 'Your data stays on your computer.'),
  tr('Bez registrace a bez účtu.', 'No sign-up and no account.'),
  tr('Bez předplatného a bez limitů.', 'No subscription and no limits.'),
  tr('Funguje i bez internetu.', 'Works without the internet too.'),
]

/** The advantage on show now; they take turns. With reduced motion the first one stays. */
export function useAdvantage() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => { if (!document.hidden) setI((n) => (n + 1) % ADVANTAGES.length) }, 3400)
    return () => clearInterval(timer)
  }, [])
  return { i, text: ADVANTAGES[i], first: ADVANTAGES[0] }
}

export const HEADLINE = tr('Fakturujte zdarma.', 'Invoicing for free.')

export function Headline() {
  const { i, text, first } = useAdvantage()
  return (
    <h1 className="font-display text-4xl leading-[1.1] font-semibold lg:pt-4">
      {HEADLINE}
      {/* Screen readers get one advantage; the captions say the rest. */}
      <span className="sr-only"> {first}</span>
      {/* Room for two lines is kept, so the captions under it don't jump. */}
      <span aria-hidden="true" className="block min-h-[2.2em]"><span key={i} className="hero-swap">{cz(text)}</span></span>
    </h1>
  )
}
