# Website (invojka.cz)

The public website presents Invojka's features in **short animated scenes** (the owner, 2026-11-27: "web, který bude prezentovat jednotlivé features v krátkých animovaných sekvencích"). Started 2026-11-27; published the same day at a GitHub address, not launched (see Publishing). What must be on the site before launch (privacy page, contact, FAQ, download instructions) is in [launch.md](launch.md) and [product.md](product.md#first-run-from-download-to-first-invoice).

## Where it lives

| Path | What it is |
|---|---|
| `website/index.html`, `website/en/index.html`, `website/entry.js` | The Czech and the English page and their shared entry (the Vite root of the website build) |
| `src/website/locale.ts` | The page's language: `tr()`, the app's texts, money and dates |
| `src/website/Page.tsx` | The page: header, hero, one section per feature, footer |
| `src/website/PageV2.tsx`, `variant.ts` | The second design of the page, shown with `?v=2` ([Two designs](#two-designs)) |
| `src/website/Compare.tsx`, `CompareTable.tsx`, `compareData.ts` | The comparison page with Fakturoid and iDoklad ([The comparison](#the-comparison)); its pages are `website/srovnani/index.html` and `website/en/comparison/index.html` |
| `src/website/content.ts` | What the page says about each scene, shared by both designs |
| `src/website/Faq.tsx` | "Časté otázky": the questions and answers, as `<details>` |
| `src/website/scene/Stage.tsx` | The scene engine: `useScene` (frames, loop, pause), `Stage` (scaling, the pointer), `click` |
| `src/website/scenes/*.tsx` | One file per scene |
| `src/website/site.css` | Tailwind, the design kit, the Terakota scheme, the faces as files |
| `vite.website.config.ts` | The build: `npm run dev:web` (port 5183), `npm run build:web` → `dist-website/` (git-ignored) |

The website is a second build in this repo so that it can import the app's components. It is a normal multi-file static site (not a single file) and it never imports the store or storage.

## Publishing

`bash scripts/deploy-website.sh` builds the site and force-pushes only the built pages to the separate public repository `premekzak/invojka-web` (GitHub Pages from `main`), the same way as the showcase; the source stays in this repository (the owner's choice, 2026-11-27, over publishing from this repository with GitHub Actions). **Run it only when the owner asks.** First published 2026-11-27; it is at https://invojka.cz/ (English: https://invojka.cz/en/) and, as GitHub Pages' copy, at https://premekzak.github.io/invojka-web/.

- **Not launched yet:** `noindex` in `website/index.html` and `robots.txt` from the script keep search engines away until [launch.md](launch.md) is done (privacy page, contact, instructions after the download). Remove both together.
- **The domain:** https://invojka.cz/ is served by Cloudflare (since 2026-11-27): a Cloudflare Workers project `invojka-web` is connected to the `premekzak/invojka-web` repository and runs `npx wrangler deploy` on every push, reading the `wrangler.jsonc` the deploy script writes (static files only, no script). So the deploy script publishes to both addresses at once; Cloudflare follows within a minute or two. `www.invojka.cz` is not set up. `DOMAIN` in the script is for GitHub Pages' own custom domain and stays empty. Asset paths are relative (`base: './'`), so the site works under `/invojka-web/` and at the domain's root alike.

## Sharing

What a link to the site shows on Facebook, LinkedIn, X and in chat apps (the owner, 2026-11-29: "aby když ho sdílím na FB se tam objevil popisek a náhled"): Open Graph tags in the head of each of the four pages, plus `twitter:card`.

- **The title and description are the page's own,** repeated in `og:title` and `og:description`; change them together. `og:url` and `og:image` must be absolute, so they name https://invojka.cz/ and a link shared from the GitHub copy shows the domain's picture.
- **The picture** is 1200 × 630, one per language: `website/public/og-cs.png` and `og-en.png` (Vite copies `public/` to the site's root). The comparison pages use their language's picture. It repeats the masthead: the logo, the headline and its first advantage on the `tint` band, in the site's scheme and faces. Its source is `scripts/og-image.html`; **`node scripts/og-image.mjs` photographs it** with the computer's Chrome or Edge. When the headline, the scheme or the logo changes, change the page and run the script; the PNGs are committed.
- **`robots.txt` lets the preview crawlers in** (Facebook, X, LinkedIn, Slack, Discord, Telegram, WhatsApp) while everyone else stays out until launch: Facebook's crawler obeys `robots.txt`, so with `Disallow: /` for all it showed nothing. The `noindex` tag does not stop previews.
- **Facebook remembers a preview.** After a deploy that changes the tags or the picture, paste the address into https://developers.facebook.com/tools/debug/ and press "Scrape Again"; when the picture changes, a new file name is the sure way.

## Measuring

Google Analytics, property `G-56ZL175GS5` ("invojka.cz"), through the owner's Tag Manager container **`GTM-NCD56WJ3`** ("invojka weby") (the owner, 2026-11-27: "chci google analytics a chci tam sledovat microeventy na webu, nastav všechno, co jde", then "GTM nastav sám"), decided knowing that [launch.md](launch.md) said no tracking on the website: the owner runs ads and wants conversions. **This is the website only. The app is never measured** (CLAUDE.md).

- **The page pushes plain events into `dataLayer`** (`track` in `src/website/analytics.ts`; the `SiteEvent` type lists them all), each with every parameter it doesn't use set to undefined, because the data layer remembers values. **The container turns them into GA4 events:** a Google tag for `G-56ZL175GS5` on "Initialization - All Pages", and one GA4 event tag "GA4 event - web events" (event name `{{Event}}`) fired by the custom-event trigger "Web events", whose regular expression lists the event names; the parameters are the data layer variables `DLV - scene`, `place`, `phase`, `question`, `percent`, `target`. Published as version 2 on 2026-11-27. `scripts/gtm-container.json` is the import file of that setup (Admin → Import Container → Merge).
- The first id the owner pasted, `GTM-MV25KJ7Z`, is not a container: it is the Google tag of the same property. Sending `gtag('event', …)` through it worked too, but the owner wants the container.
- **Nothing loads from Google and nothing is sent before consent.** `src/website/Consent.tsx` asks at the bottom of the window; "Odmítnout" and "Povolit měření" are equal buttons. **Once answered, the banner does not come back:** the footer's "Nastavení měření", which opened it again, was taken out (the owner, 2026-11-29: "dej pryč odkaz z patičky na nastavení měření"), knowing that a visitor can then change the answer only by clearing the site's data or with `?notrack` below; consent is supposed to be as easy to take back as to give, so put a way back before launch if a lawyer or an ad platform asks for it. The choice is in `localStorage` (`invojka-web-measuring`). Only `analytics_storage` is granted; the three advertising signals stay denied (change it in `analytics.ts` and in the banner's text together if remarketing is ever wanted).
- What happens before the visitor answers waits in the page and is sent only after "yes"; after "no" it is dropped and nothing is recorded.
- **`?notrack` switches measuring off in that browser for good** (the owner, 2026-11-27, so his own visits don't count): https://invojka.cz/?notrack stores the banner's "denied", so the banner doesn't ask and nothing loads from Google from then on, on both language pages. `?notrack=0` forgets it. It is per browser and per address (invojka.cz and the GitHub copy each need it once).
- The dev server never contacts Google; it prints the events to the console (`[measure]`).
- Checked on the published site (2026-11-27): no request to Google before consent; after it `page_view` and the events go to `G-56ZL175GS5`. Google's own "enhanced measurement" adds `scroll` at 90 % and others next to ours.
- **Still to do in Analytics itself** (Admin): mark `download_click` as a key event, and register the parameters `scene`, `place`, `phase`, `question`, `percent`, `target` as event-scoped custom dimensions, or they cannot be used in reports.

| Event | Parameters | When |
|---|---|---|
| `download_click` | `place`: `masthead`, `closing` | A click on "Stáhnout zdarma" (the conversion) |
| `scene_view` | `scene`: `invoice`, `install`, `stats`, `files` | A scene came on screen, once per visit |
| `scene_complete` | `scene` | A scene played to its end while on screen, once per visit |
| `scene_caption_click` | `scene`, `phase` (1 to 3, as numbered on the page) | A click on a caption beside a scene |
| `faq_open` | `question` (its text) | A question was opened |
| `scroll_depth` | `percent`: 25, 50, 75, 100 | How far down the page, once each |
| `outbound_click` | `target`: `github`, `demo`; for the demo also `place` | The link to the source code, or to the demo |

When an event or parameter is added or renamed, change `SiteEvent`, this table, the container (the trigger's list and a variable, then `scripts/gtm-container.json`) and the custom dimensions in Analytics together. The banner's text must stay true to all of this. The FAQ does not mention measuring (the owner, 2026-11-27: measuring a website is normal and has nothing to do with the app).

## The demo

https://invojka.cz/demo/ is the showcase build (the app on made-up data, [development.md](development.md#showcase-for-testers)) on the website's own domain (the owner, 2026-11-27: "na webu by taky měl být odkaz na demo, ideálně na stejné doméně"). `scripts/deploy-website.sh` builds it (`npm run build:showcase`) and copies its one file into `demo/` of the published site, so every website deploy also publishes the current app as the demo. It keeps its own `noindex`. The app is never measured, so the demo carries no Tag Manager and no consent banner.

The page links to it under both download buttons ("Nebo si nejdřív vyzkoušejte demo v prohlížeči"); the English page opens it with `?lang=en`. The click is measured as `outbound_click` with `target: demo` and `place`. The link leads nowhere on the dev server, which has no `demo/`. The older copy at https://premekzak.github.io/invojka-demo/ is still published by `scripts/deploy-showcase.sh` and is not linked from anywhere.

## Two languages

Czech at the site's root (`website/index.html`) and English in `en/` (`website/en/index.html`), added 2026-11-27 (the owner: "udělej anglickou verzi webu"). Both pages load the same code; the page's `<html lang>` decides the language once, in `src/website/locale.ts`.

- **The website's own sentences are written where they are used,** as `tr('česky', 'in English')`. A new sentence without both halves does not compile, so the two versions cannot drift apart.
- **The scenes take the app's texts** from `app` in `locale.ts`, which is the app's `cs.ts` or `en.ts`, so a scene reads as the app does in that language; money and dates go through `money()` and `date()` there. The made-up Czech businesses keep their names in both; invoice lines, folder names (Faktury / Invoices) and the Windows folder window are translated.
- `cz()` (no line break after a one-letter word) leaves English text alone.
- The footer links to the other language; nothing redirects by itself. Only the Czech title and description were written by the owner's wording; the English ones are a translation to be checked by him.
- `hreflang` links between the two pages are left out until the site has its final address (they need absolute addresses, and Vite's build fails on a relative link to a folder).

## Two designs

The page exists in two designs, switched by a parameter in the address (the owner, 2026-11-29: "chci udělat další variantu webu. Nechat původní, ale mít další verzi, mezi kterými by šlo přepínat parametrem. Nová verze by měla větší claimy nadpisy, minimalističtější design, animace by zůstaly"). **The original is the default; `?v=2` shows the second** (https://invojka.cz/?v=2, English https://invojka.cz/en/?v=2). Neither is chosen yet: the second is on trial, for the owner to compare.

- **What the second design changes** (`PageV2.tsx`): one white page from top to bottom, with no `tint` bands and no closing block in the accent, so sections are told apart by space alone; every section is one centred column with a very large claim (the display face, 60 to 96 px at the top and the end, 48 to 72 px in a feature), one sentence, the scene, and the scene's parts in a row under it with a line above each (the playing one in `link`, heavier and in ink) instead of numbered captions beside it. The feature headings are shortened into claims ("Žádná instalace. Žádná registrace.", "Vaše data. Vaše soubory."); the wording is Claude's and waits for the owner's word.
- **What stays the same:** the four scenes and their pace, the changing advantage under the headline, the download and demo links, the browsers' logos, the FAQ, the footer, the consent banner and every measured event. The Rules below are written for the original; where they speak of `tint` bands, the masthead's two columns and the accent closing block, they don't describe the second design.
- **The texts are shared** (`content.ts`): `title` is the original's heading and `claim` the second design's; leads and captions are the same sentences, so a change of wording reaches both.
- `variant.ts` reads the parameter once. The footer's link to the other language keeps the design (`keepVariant`); nothing is stored, so an address without the parameter is always the original.
- **Measuring:** the events don't name the design. In Analytics the two can be told apart by the page's address (`page_location` contains `?v=2`). If the designs are ever compared on real visitors, add a `variant` parameter to the events (and to the container and the custom dimensions, as described under Measuring).
- When one design is chosen, delete the other (`Page.tsx`'s shared parts, `Footer`, `DownloadLink` and the rest, are imported by `PageV2.tsx`) and this section.

## The comparison

https://invojka.cz/srovnani/ (English: `/en/comparison/`) sets Invojka beside Fakturoid and iDoklad, 72 parameters in ten groups (the owner, 2026-11-29: "chtěl bych porovnání s fakturoidem a idokladem. Udělej porovnávací stránku. Honest. Co nejvíc parametrů"). The home page links to it from a section of its own, from the footer and from a question in the FAQ.

- **The section on the home page** (the owner, 2026-11-30: "chci aby z webu vedl odkaz na srovnání", then "udělej ten link výrazný, třeba celou sekci"; a small link in the header was tried first) sits between the files feature and the FAQ, in both designs: the heading "Invojka, Fakturoid, nebo iDoklad?", one sentence with the number of parameters, four rows of the real table and the button "Zobrazit celé srovnání". The rows are the ones marked `teaser: true` in `compareData.ts`, drawn by the same `CompareTable` as the comparison page, so they can't drift from it. **Two of the four are rows where Invojka is behind** (phone, bank matching); keep that balance when the rows change, and change "čtyři" in the sentence with their number. The button is dark (`brand`), so the accent download button stays the page's main action. In the original design the section is a `tint` band with the table on a white box (Invojka's column is on `tint` and would vanish otherwise), and the FAQ after it moved to white. The click is not measured.

- **Honest means the rows where Invojka loses stay** (no phone, no automatic bank matching or reminders, no expenses, stock, quotes, VAT return, API or users, no chat or phone support, one developer, backup is the user's job), and above the table a verdict says in equal length who Invojka suits and who is better off with the other two. Don't remove a row because it looks bad, and don't add one only because it looks good. The support row says "Chybu můžete nahlásit na GitHubu a autor ji vyřeší" (the owner, 2026-11-29, instead of "odpověď nikdo neslibuje", which he found needlessly negative); it is his promise to keep.
- **About the competitors, only what their own public pages say,** read on the date in `CHECKED` (`compareData.ts`); the pages are listed on the page ("Odkud to víme") and in `SOURCES`. What was not found on those pages is marked "Nedohledali jsme", never guessed and never "no". Comparative advertising must be true and checkable, so every figure needs a page behind it.
- **Prices and plans go out of date.** Before a website deploy more than a few weeks after `CHECKED`, read both price lists again, correct the rows and move the date. iDoklad's page shows three prices per plan without saying which billing period each belongs to, so the page gives the range ("od 187 … až 240 Kč") and not "yearly" or "monthly".
- Invojka's column is what the app does today. When a feature lands or goes (currencies, invoice languages, expenses, a phone version), change its row.
- A mark is a shape with words (tick, dash, cross, question mark), never a colour alone; Invojka's column is on `tint`. On a phone each parameter is a block with the three services under each other.
- `main.tsx` picks the page by `<html data-page="compare">`; the page has one design (like the second design of the home page) and no scenes. The older research is in [competitor-fakturoid.md](competitor-fakturoid.md).
- **Open:** the owner has not read the table yet; the mistake-reporting link goes to GitHub issues until the site has a contact ([launch.md](launch.md)).

## Rules

- **Scenes are built from the app's real components** (the owner's choice, 2026-11-27, over screen recordings and over the live app driven by a script): `Steps`, `Button`, `Card`, the `.control` box, and the app's own Czech texts from `src/i18n/cs.ts`. A scene shows only the part of the screen it is about. When the screen it copies changes, change the scene with it; each scene's header comment names its source screen.
- **The site wears the app's default scheme** (Terakota; the owner, 2026-11-27), so scenes and the page are one piece. Role utilities only, as in the app. White sections alternate with pale blocks in `tint`; one hue family.
- **Made-up data only.** Names, IČ (with a wrong check digit, so they belong to nobody) and amounts are invented. Never the owner's clients.
- **No CDN and no third-party requests, with one recorded exception: measuring, after consent** (see [Measuring](#measuring)). Fonts and scripts are served from the site itself.
- **A scene is an illustration, not a control:** the stage is `inert` and `aria-hidden`; the captions beside it say the same in words. Scenes play only while on screen, and with reduced motion don't play at all (the captions switch between finished pictures). **There is no pause button** (the owner, 2026-11-27: "autoplay můžeme nechat, tlačítko pozastavit bych dal pryč"), a recorded exception to the rule that anything moving by itself for more than a few seconds can be stopped; the owner was told. **The pace is 1.5 times slower than the frames are written** (`PACE` in `Stage.tsx`; the owner, the same day: "animace by měla být pomalejší").
- A stage is drawn at a fixed size and scaled down like a video, so it looks the same on a phone. On phones the scene goes above its captions.
- **Recorded exception: the folder windows are Windows 11's own** (the owner, 2026-11-27: "chtělo by to aby ten výběr složky byl opravdový, třeba z windows 11"), because that is the window a visitor will meet. It is not built from the app's components, it has a shadow, and its blue, yellow and greys are outside the scheme (`.win11` and the `--win-*` values in `site.css`). Nothing else on the site may use them. Chrome's own questions after the folder is chosen (may the site see and change the files) are left out of the scene.
- **Recorded exception: the browsers' own logos under the masthead's download button** (the owner, 2026-11-27: "můžeme dát k prohlížečům jejich ikonky?", choosing the original multicolour ones over one-colour marks). In the line "Pro Chrome a Edge na počítači. Bez registrace." each name has its logo in front, 16 px (`Browser` in `Page.tsx`). They go against the one hue family and the "no multicolour brand logos, plain text" of 2026-10-18, on purpose and only here: the closing block (on the accent), the installation caption and the FAQ keep plain names. The files are `src/website/logos/chrome.svg` and `edge.svg`, the companies' current logos (taken from Wikimedia Commons), used unchanged as images; don't recolour or redraw them. Before launch, check them against Google's and Microsoft's brand pages.
- **The FAQ says only what is true today** (added 2026-11-27 from the October mockup's three questions and the topics in [launch.md](launch.md)): free, who sees the data, a broken computer, coming from another service (the built-in Fakturoid and iDoklad import, and "váš AI agent vám pomůže" with anything else, the owner's wording), two computers, browsers, the accountant, updating. The owner took out the line that Invojka does not earn on the data (the competitors do not either; they earn on subscriptions) and the question about the project ending. When updates, browser support or the export change, change the answer. It gives no legal guarantee ("the user answers for what they write") and no retention period in years, because none is recorded in [czech-rules.md](czech-rules.md) yet.
- **Never "faktury se nikam neposílají"** (the owner, 2026-11-29: "faktury přece děláme proto, abychom je někomu poslali"). The FAQ, the consent banner and the files scene's caption say where the data are kept and that Invojka has no server or uploads nothing by itself.
- **The FAQ links to the comparison** (the owner, the same day: "přidej také odkaz pro porovnání"): the question "Čím se Invojka liší od Fakturoidu a iDokladu?", third in the list, answers in two sentences, one for each side, and ends with the link. It must stay true to the table (the free plans up to five customers, the phone, bank matching, reminders). The click is not measured.
- **The headline changes** (the owner, 2026-11-27: "úvodní CTA v hero sekci by se mělo měnit a prezentovat výhody. Klidně můžeme dát nějakou výraznější doplňkovou barvu nebo efekt"): "Fakturujte zdarma." stays, and under it four advantages take turns every 3.4 s (`ADVANTAGES` in `Page.tsx`), each rising in, in the `link` colour (a deeper step of the accent). A marker stroke drawn under the phrase was tried first and turned down (the owner: "to podtržení se mi nelíbí"); don't underline it. More aggressive effects were tried the same day and all turned down: the sentence in a stamp frame, a receipt strip, a dark label, then a small rectangular stamp and a round seal in stamp-pad blue ("bez razítka"). The rust sentence stays; don't bring those back. The download button's label does not change. With reduced motion the first advantage stays.
- **The page ends with a closing block in the accent itself** with the download button once more (the owner, the same day), the one strong area of the page; its button is the logo's dark pair (`brand`, `brand-fg`), because an accent button would vanish on it.
- **The product is the masthead** (the owner, 2026-11-27: "header skromnější a jako masthead použít trochu větší animaci produktu", then "header se plete s animací, protože je stejně barevný, ty tři kroky které vysvětlují, jsou už pod foldem"): the logo bar and the top share a `tint` band, so the headline does not run into the scene (which is drawn on the page colour). In a wider container (`max-w-7xl`) the invoice scene is on the right, up to 1.25 times its size (`maxScale` on `Stage`); on the left the headline with the changing advantage, the scene's three captions and the download button, all above the fold. The invoice scene is therefore not a feature section of its own; the sections after the masthead alternate white and tint, starting with white.
- **The top bar holds only the logo** (the owner, 2026-11-27: "vyhodíme tlačítko stáhnout a faq nahoře, protože se to míchá s tlačítky v animaci"). The download button is beside the headline and in the closing block; the FAQ is reached by scrolling.
- **No spot colour for now** (the owner, 2026-11-27): a vivid colour outside the scheme was tried on the headline's changing advantage only (blue, petrol, raspberry, emerald, violet, behind a chooser) and put off: "zatím to necháme bez doplňkové barvy". The advantage stays in `link` rust.
- **One-letter words never end a line** (the owner: "funguje i bez internetu je zalomeno za i, to nevypadá hezky"): every sentence goes through `cz()` in `src/website/text.ts`, which puts a non-breaking space after a, i, k, o, s, u, v, z.

## How a scene works

A scene is a state object and a list of frames, `{ wait, set }`: wait that many milliseconds, then change those fields. `phase` numbers the parts of the story; the captions beside the scene follow it and jump to it. The pointer goes to the element marked `data-cue="…"` named in `cursor`; `click('cue')` gives the three frames of a click. The first frame's `wait` is the pause before the loop starts again.

## Scenes

| Scene | File | Copies | Story |
|---|---|---|---|
| An invoice in four steps | `scenes/InvoiceSteps.tsx` | The draft editor ([ui.md](ui.md), `#/invoices/:id`) | Type three letters and pick the customer; the lines are prefilled from their last invoice; change one quantity; skip to the review; issue; "Faktura je vystavená" |
| No installation | `scenes/Install.tsx` | The welcome screen, the first onboarding step and Home's "Nová faktura" tile ([ui.md](ui.md)) | Click the download button, the file appears, open it; "Vybrat složku s daty" and the system's folder window, where the scene makes the folder first ("Nová složka", types "Faktury") and then chooses it, because a new user has no folder for the data yet (the owner, 2026-11-27). The folder is called "Faktury", not "Invojka" (the owner, the same day, asked why it should be named after the program): the name says what is in it, and nothing depends on it. The other scenes use the same name; "Jak začínáte?" and the first choice; cut to the Home tile (the steps between are left out). The download page is drawn plainly and copies no browser |
| Statistics | `scenes/Stats.tsx` | Statistiky (`src/features/stats/StatsPage.tsx`), drawn with the app's own `BarChart` and `Segmented` | Revenue 2026 by month beside 2025, the columns growing; a click on "Všechny roky" and the years; cut to "Největší odběratelé" with the share bars growing |
| Your data are your files | `scenes/Files.tsx` | The confirmation after issuing, and the data folder's files ([data-model.md](data-model.md)) | "Vystavit" in a cut-down invoice card; the PDF appears in the folder window beside it (`Disk Google › Faktury › pdf › 2026`), first syncing, then synced; a click on "Faktury" in the path shows the folder's top level: `pdf`, `AGENTS.md` and the three JSON files. The folder window is the Windows 11 one of the installation scene; the drive is named in words, with no service's logo |

Features alternate: one has its scene on the right on a `tint` block, the next on the left on the white page (`flip`).

## Open

- **Logos of the drives** (the owner, 2026-11-27: "možná bych tam dal i loga google drive, onedrive, dropbox", on the page, not in a scene). Under the files scene there is a row naming Disk Google, OneDrive and Dropbox in words for now. To decide: the real multicolour logos (against the one-hue-family rule above and the owner's own "no multicolour brand logos, plain text" of 2026-10-18; a recorded exception if chosen) or one-colour marks in ink; the official files must come from each company's brand page, used unchanged and without implying endorsement.

- The other scenes and the rest of the page (the owner judges the sample first).
- The download instructions after the click.
- The bundle carries all of `cs.ts` (about 100 kB gzipped in total); split the texts the scenes use if it matters.
