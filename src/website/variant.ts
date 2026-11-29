/* The page exists in two designs (the owner, 2026-11-29): the original, and a second one with larger claims and less
   around them. `?v=2` in the address shows the second; anything else shows the original. Both use the same scenes,
   texts (content.ts), FAQ, footer and measuring. docs/website.md#two-designs. */

export const VARIANT: 1 | 2 = new URLSearchParams(location.search).get('v') === '2' ? 2 : 1

/** A link to another page of the site (the other language) stays in the design the visitor is looking at. */
export const keepVariant = (href: string) => (VARIANT === 2 ? `${href}?v=2` : href)
