import { tr } from './locale'

/* The comparison of Invojka with Fakturoid and iDoklad (the owner, 2026-11-29: "porovnávací stránka. Honest. Co nejvíc
   parametrů"). Rules, also in docs/website.md#the-comparison:

   - HONEST: every row where a competitor is better stays, and says so. Rows are not chosen to flatter Invojka.
   - Only what the services say about themselves on their own public pages, read on CHECKED; the pages are in SOURCES.
     What was not found on the pages read is 'unknown' ("Nedohledali jsme"), never a guess and never a "no".
     A few Fakturoid cells (two-step sign-in, cash and cash on delivery) come from its public demo, read 2026-10-18
     (docs/competitor-fakturoid.md).
   - Prices and plans change. Before every website deploy that is more than a few weeks after CHECKED, read the price
     lists again and move the date. A wrong figure about a competitor is the one thing on this site that can do harm.
   - Invojka's column is what the app does today, not the roadmap. When a feature lands or goes, change its row. */

/** When the competitors' pages were last read. */
export const CHECKED = tr('29. 11. 2026', '29 Nov 2026')

export const SOURCES: { name: string; links: { label: string; href: string }[] }[] = [
  { name: 'Fakturoid', links: [
    { label: tr('ceník', 'price list'), href: 'https://www.fakturoid.cz/cenik' },
    { label: tr('srovnání tarifů', 'plan comparison'), href: 'https://www.fakturoid.cz/podrobne-srovnani-tarifu' },
    { label: tr('bezpečnost dat', 'data security'), href: 'https://www.fakturoid.cz/bezpecnost-vasich-dat' },
    { label: tr('obchodní podmínky', 'terms'), href: 'https://www.fakturoid.cz/obchodni-podminky' },
    { label: tr('párování plateb', 'payment matching'), href: 'https://www.fakturoid.cz/podpora/automatizace/parovani-plateb-s-bankou' },
  ] },
  { name: 'iDoklad', links: [
    { label: tr('ceník', 'price list'), href: 'https://www.idoklad.cz/cenik' },
    { label: tr('vlastnosti', 'features'), href: 'https://www.idoklad.cz/vlastnosti' },
    { label: tr('bezpečnost a zálohování', 'security and backup'), href: 'https://www.idoklad.cz/bezpecnost-a-zalohovani' },
    { label: tr('podmínky použití', 'terms of use'), href: 'https://www.idoklad.cz/podminky-pouziti' },
  ] },
]

/** yes: has it. part: with a limit, by hand, or only in a paid plan. no: doesn't have it. unknown: we did not find it on the pages we read (which is not the same as "they don't have it"). */
export type Mark = 'yes' | 'part' | 'no' | 'unknown'
export type Cell = { mark: Mark; text?: string }
/** `teaser`: one of the few rows the home page shows above its link to this page (TEASER below). */
export type Row = { what: string; invojka: Cell; fakturoid: Cell; idoklad: Cell; teaser?: boolean }
export type Group = { title: string; rows: Row[] }

const yes = (text?: string): Cell => ({ mark: 'yes', text })
const part = (text: string): Cell => ({ mark: 'part', text })
const no = (text?: string): Cell => ({ mark: 'no', text })
const unknown: Cell = { mark: 'unknown' }

// Plan names, so a renamed plan is changed once.
const F_LITE = tr('od tarifu Na lehko', 'from the Na lehko plan')
const F_DAY = tr('od tarifu Na každý den', 'from the Na každý den plan')
const F_MAX = tr('jen tarif Na maximum', 'the Na maximum plan only')
const I_BASIC = tr('od tarifu Základní', 'from the Základní plan')
const I_FAV = tr('od tarifu Oblíbený', 'from the Oblíbený plan')

export const GROUPS: Group[] = [
  {
    title: tr('Cena', 'Price'),
    rows: [
      {
        what: tr('Cena', 'Price'), teaser: true,
        invojka: yes(tr('Zdarma, celá aplikace', 'Free, the whole app')),
        fakturoid: part(tr('Zdarma do 5 odběratelů. Placené tarify 164, 231 a 429 Kč měsíčně bez DPH (199, 279 a 519 Kč s DPH)', 'Free up to 5 customers. Paid plans 164, 231 and 429 Kč a month excluding VAT (199, 279 and 519 Kč including VAT)')),
        idoklad: part(tr('Zdarma do 5 kontaktů. Placené tarify od 187, 358 a 625 Kč měsíčně bez DPH, podle délky předplatného až 240, 430 a 750 Kč', 'Free up to 5 contacts. Paid plans from 187, 358 and 625 Kč a month excluding VAT, up to 240, 430 and 750 Kč depending on the billing period')),
      },
      {
        what: tr('Počet odběratelů', 'Number of customers'),
        invojka: yes(tr('Bez omezení', 'Unlimited')),
        fakturoid: part(tr('5 zdarma, bez omezení v placených tarifech', '5 for free, unlimited in paid plans')),
        idoklad: part(tr('5 zdarma, bez omezení v placených tarifech', '5 for free, unlimited in paid plans')),
      },
      {
        what: tr('Počet faktur', 'Number of invoices'),
        invojka: yes(tr('Bez omezení', 'Unlimited')),
        fakturoid: yes(tr('Bez omezení', 'Unlimited')),
        idoklad: unknown,
      },
      {
        what: tr('Sleva při roční platbě, zkušební doba', 'Yearly discount, trial'),
        invojka: yes(tr('Není co zkoušet ani platit', 'Nothing to try or pay for')),
        fakturoid: yes(tr('30 dní na zkoušku, roční platba levnější, sleva pro začínající', '30-day trial, cheaper when paid yearly, a discount for new businesses')),
        idoklad: yes(tr('60 dní nejvyššího tarifu na zkoušku bez karty, roční platba levnější', '60 days of the top plan with no card, cheaper when paid yearly')),
      },
      {
        what: tr('Více firem', 'Several businesses'),
        invojka: yes(tr('Zdarma, každá firma má svou složku', 'Free, one folder per business')),
        fakturoid: unknown,
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('Data a soukromí', 'Data and privacy'),
    rows: [
      {
        what: tr('Kde jsou faktury uložené', 'Where the invoices are kept'), teaser: true,
        invojka: yes(tr('Ve složce ve vašem počítači', 'In a folder on your computer')),
        fakturoid: part(tr('Na serverech provozovatele „v zahraničí“', "On the operator's servers “abroad”")),
        idoklad: part(tr('V cloudu Microsoft Azure v EU', 'In the Microsoft Azure cloud in the EU')),
      },
      {
        what: tr('Registrace a účet', 'Sign-up and account'),
        invojka: yes(tr('Žádné', 'None')),
        fakturoid: part(tr('E-mail a heslo', 'E-mail and password')),
        idoklad: part(tr('E-mail a heslo', 'E-mail and password')),
      },
      {
        what: tr('Funguje bez internetu', 'Works without the internet'),
        invojka: yes(tr('Ano. Jen kurzy měn a hledání v ARES potřebují připojení', 'Yes. Only exchange rates and the ARES lookup need a connection')),
        fakturoid: no(tr('Online služba', 'An online service')),
        idoklad: no(tr('Online služba', 'An online service')),
      },
      {
        what: tr('Zálohování', 'Backup'),
        invojka: part(tr('Je na vás: složku mějte na Disku Google, OneDrivu nebo Dropboxu', 'It is up to you: keep the folder on Google Drive, OneDrive or Dropbox')),
        fakturoid: yes(tr('Denně, s kopií na vzdáleném místě', 'Daily, with a copy at a remote site')),
        idoklad: yes(tr('Denně, tři datová centra', 'Daily, three data centres')),
      },
      {
        what: tr('Dvoufázové přihlášení', 'Two-step sign-in'),
        invojka: part(tr('Není se kam přihlašovat. Data chrání váš počítač a váš disk', 'There is nothing to sign in to. Your computer and your drive protect the data')),
        fakturoid: yes(),
        idoklad: yes(),
      },
      {
        what: tr('Když přestanete platit nebo zrušíte účet', 'When you stop paying or cancel'),
        invojka: yes(tr('Nic se nestane. Soubory zůstanou ve vaší složce', 'Nothing happens. The files stay in your folder')),
        fakturoid: part(tr('Zrušením účtu se data smažou. Předtím si je můžete exportovat', 'Cancelling the account deletes the data. You can export it first')),
        idoklad: part(tr('Zrušením účtu se data smažou. Při přechodu na tarif Zdarma zůstanou, nové faktury jen pro 5 kontaktů', 'Cancelling the account deletes the data. On a downgrade to the free plan it stays, with new invoices for 5 contacts only')),
      },
      {
        what: tr('Když služba skončí', 'If the service ends'),
        invojka: yes(tr('Stažený soubor funguje dál, data jsou čitelné soubory', 'The downloaded file keeps working, and the data are readable files')),
        fakturoid: unknown,
        idoklad: unknown,
      },
      {
        what: tr('Formát dat', 'Data format'),
        invojka: yes(tr('Čitelné soubory JSON a PDF, které otevřete i bez Invojky', 'Readable JSON files and PDFs that open without Invojka too')),
        fakturoid: part(tr('Export faktur, nákladů, příloh a kontaktů', 'Export of invoices, expenses, attachments and contacts')),
        idoklad: part(tr('Export do XLS a dalších formátů', 'Export to XLS and other formats')),
      },
      {
        what: tr('Otevřený zdrojový kód', 'Open source'),
        invojka: yes(tr('Ano, na GitHubu', 'Yes, on GitHub')),
        fakturoid: no(),
        idoklad: no(),
      },
      {
        what: tr('Kdo za tím stojí', 'Who is behind it'),
        invojka: part(tr('Jeden vývojář, který ji dělá hlavně pro sebe', 'One developer, who builds it mainly for himself')),
        fakturoid: yes(tr('Fakturoid s.r.o., Praha', 'Fakturoid s.r.o., Prague')),
        idoklad: yes(tr('Seyfor, a. s., Brno', 'Seyfor, a. s., Brno')),
      },
    ],
  },
  {
    title: tr('Kde to běží', 'Where it runs'),
    rows: [
      {
        what: tr('Prohlížeče na počítači', 'Browsers on a computer'),
        invojka: part(tr('Jen Chrome a Edge', 'Chrome and Edge only')),
        fakturoid: yes(tr('Jakýkoli moderní prohlížeč', 'Any modern browser')),
        idoklad: yes(tr('Edge, Chrome, Safari, Firefox', 'Edge, Chrome, Safari, Firefox')),
      },
      {
        what: tr('Telefon a tablet', 'Phone and tablet'), teaser: true,
        invojka: no(tr('Ne', 'No')),
        fakturoid: yes(tr('Aplikace pro iOS a Android', 'Apps for iOS and Android')),
        idoklad: yes(tr('Aplikace pro iOS a Android', 'Apps for iOS and Android')),
      },
      {
        what: tr('Práce na více počítačích', 'Working on several computers'),
        invojka: part(tr('Přes sdílenou složku na disku, vždy jen na jednom najednou', 'Through a synced folder, on one computer at a time')),
        fakturoid: yes(tr('Odkudkoli po přihlášení', 'From anywhere after signing in')),
        idoklad: yes(tr('Odkudkoli po přihlášení', 'From anywhere after signing in')),
      },
      {
        what: tr('Instalace', 'Installation'),
        invojka: yes(tr('Žádná. Jeden stažený soubor', 'None. One downloaded file')),
        fakturoid: yes(tr('Žádná. Web', 'None. A website')),
        idoklad: yes(tr('Žádná. Web', 'None. A website')),
      },
      {
        what: tr('Aktualizace', 'Updates'),
        invojka: part(tr('Ručně: stáhnete nový soubor', 'By hand: you download the new file')),
        fakturoid: yes(tr('Samy', 'Automatic')),
        idoklad: yes(tr('Samy', 'Automatic')),
      },
      {
        what: tr('Tmavý režim', 'Dark mode'),
        invojka: yes(),
        fakturoid: yes(),
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('Doklady', 'Documents'),
    rows: [
      { what: tr('Faktura s více položkami', 'Invoice with several lines'), invojka: yes(), fakturoid: yes(), idoklad: yes() },
      { what: tr('Zálohová faktura', 'Proforma invoice'), invojka: yes(), fakturoid: yes(), idoklad: yes() },
      {
        what: tr('Daňový doklad k přijaté platbě', 'Tax document for a received payment'),
        invojka: yes(), fakturoid: yes(), idoklad: unknown,
      },
      { what: tr('Opravný daňový doklad (dobropis)', 'Credit note'), invojka: yes(), fakturoid: yes(), idoklad: yes() },
      {
        what: tr('Pravidelné faktury', 'Recurring invoices'),
        invojka: part(tr('Připomene je na úvodní stránce, vystavíte jedním klikem. Samy se nevystaví ani neodešlou', 'Home reminds you and you issue them in one click. They are not issued or sent by themselves')),
        fakturoid: part(tr('Jedna v nižších tarifech, bez omezení v tarifu Na maximum', 'One in the lower plans, unlimited in the Na maximum plan')),
        idoklad: yes(tr('Samy se vystaví a odešlou', 'Issued and sent by themselves')),
      },
      {
        what: tr('Předvyplnění podle minulé faktury', 'Prefilled from the last invoice'),
        invojka: yes(tr('Vždy, stačí vybrat odběratele', 'Always, just pick the customer')),
        fakturoid: unknown,
        idoklad: unknown,
      },
      { what: tr('Dodací list', 'Delivery note'), invojka: yes(), fakturoid: yes(), idoklad: unknown },
      {
        what: tr('Pokladní doklad', 'Cash receipt'),
        invojka: part(tr('Příjmový', 'For income')),
        fakturoid: part(tr(`Příjmový ve všech tarifech, výdajový ${F_DAY}`, `For income in every plan, for expenses ${F_DAY}`)),
        idoklad: yes(tr('Příjmové i výdajové', 'For income and expenses')),
      },
      {
        what: tr('Cenové nabídky', 'Quotes'),
        invojka: no(),
        fakturoid: part(F_MAX),
        idoklad: yes(),
      },
      {
        what: tr('Prodejky a pokladna', 'Sales receipts and a till'),
        invojka: no(),
        fakturoid: unknown,
        idoklad: part(I_FAV),
      },
      {
        what: tr('Ceník položek', 'Price list of items'),
        invojka: yes(),
        fakturoid: part(F_DAY),
        idoklad: part(I_BASIC),
      },
      {
        what: tr('Sklad', 'Stock'),
        invojka: no(),
        fakturoid: part(F_MAX),
        idoklad: part(I_BASIC),
      },
      {
        what: tr('Náklady a přijaté faktury', 'Expenses and received invoices'),
        invojka: no(tr('Invojka eviduje jen vydané doklady', 'Invojka keeps issued documents only')),
        fakturoid: part(F_DAY),
        idoklad: yes(),
      },
      {
        what: tr('Čtení účtenek a faktur pomocí AI', 'Reading receipts and invoices with AI'),
        invojka: no(),
        fakturoid: part(tr(`${F_DAY}, 5 v ceně, dalších 100 za 400 Kč bez DPH`, `${F_DAY}, 5 included, 100 more for 400 Kč excluding VAT`)),
        idoklad: part(tr('3 v ceně, dalších 100 za 500 Kč bez DPH', '3 included, 100 more for 500 Kč excluding VAT')),
      },
      {
        what: tr('Zamykání vystavených dokladů', 'Locking issued documents'),
        invojka: yes(),
        fakturoid: part(F_LITE),
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('Vzhled a jazyk faktury', 'Look and language of the invoice'),
    rows: [
      { what: tr('QR kód pro platbu', 'QR payment code'), invojka: yes(), fakturoid: yes(), idoklad: unknown },
      {
        what: tr('Logo, razítko a podpis', 'Logo, stamp and signature'),
        invojka: yes(),
        fakturoid: yes(),
        idoklad: part(tr('Logo ano, razítko neuvádí', 'A logo, yes; a stamp is not mentioned')),
      },
      {
        what: tr('Šablony vzhledu', 'Designs'),
        invojka: yes(tr('4 vzhledy a 6 barev', '4 designs and 6 colours')),
        fakturoid: yes(tr('6 vzhledů a barvy', '6 designs and colours')),
        idoklad: yes(tr('3 šablony a barvy', '3 templates and colours')),
      },
      {
        what: tr('Jazyky faktury', 'Invoice languages'),
        invojka: part(tr('4: čeština, angličtina, němčina, slovenština', '4: Czech, English, German, Slovak')),
        fakturoid: yes(tr('11 jazyků', '11 languages')),
        idoklad: unknown,
      },
      {
        what: tr('Cizí měny', 'Foreign currencies'),
        invojka: yes(tr('27 měn', '27 currencies')),
        fakturoid: yes(tr('Více než 30 měn', 'More than 30 currencies')),
        idoklad: yes(),
      },
      {
        what: tr('Kurzy měn', 'Exchange rates'),
        invojka: yes(tr('Samy z ECB, kurz ČNB ze souboru nebo ručně', 'Automatic from the ECB; the ČNB rate from a file or by hand')),
        fakturoid: yes(tr('Samy z ČNB a ECB', 'Automatic from the ČNB and the ECB')),
        idoklad: yes(tr('Samy', 'Automatic')),
      },
      {
        what: tr('Faktura jako webová stránka pro odběratele', 'The invoice as a web page for the customer'),
        invojka: no(tr('Jen PDF', 'A PDF only')),
        fakturoid: yes(),
        idoklad: unknown,
      },
      {
        what: tr('Formát ISDOC', 'The ISDOC format'),
        invojka: yes(tr('V exportu pro účetní', 'In the export for the accountant')),
        fakturoid: yes(),
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('DPH a daně', 'VAT and taxes'),
    rows: [
      { what: tr('Plátce i neplátce DPH', 'VAT payers and non-payers'), invojka: yes(), fakturoid: yes(), idoklad: yes() },
      { what: tr('Identifikovaná osoba', 'Identified person'), invojka: yes(), fakturoid: yes(), idoklad: unknown },
      { what: tr('Přenesená daňová povinnost', 'Reverse charge'), invojka: yes(), fakturoid: yes(), idoklad: unknown },
      {
        what: tr('Hlídání obratu pro registraci k DPH', 'Watching the turnover limit for VAT registration'),
        invojka: yes(),
        fakturoid: part(F_LITE),
        idoklad: unknown,
      },
      {
        what: tr('Přiznání k DPH, kontrolní a souhrnné hlášení', 'VAT return, control statement and summary statement'),
        invojka: no(tr('Ne. Podklady předáte účetní exportem', 'No. You hand the figures to your accountant as an export')),
        fakturoid: part(F_MAX),
        idoklad: part(tr(`Přiznání a kontrolní hlášení ${I_FAV}`, `The return and the control statement ${I_FAV}`)),
      },
      {
        what: tr('Režim OSS', 'The OSS scheme'),
        invojka: no(),
        fakturoid: part(F_MAX),
        idoklad: unknown,
      },
      {
        what: tr('Průběžný odhad daně a pojistného pro OSVČ', 'Running estimate of tax and insurance for sole traders'),
        invojka: yes(tr('Včetně srovnání s paušální daní', 'With a comparison with the flat-rate tax')),
        fakturoid: part(F_LITE),
        idoklad: unknown,
      },
      {
        what: tr('Přiznání k dani z příjmů', 'Income tax return'),
        invojka: no(tr('Jen odhad, formulář ne', 'An estimate only, not the form')),
        fakturoid: part(F_LITE),
        idoklad: part(I_FAV),
      },
      {
        what: tr('Kontrola nespolehlivého plátce DPH', 'Unreliable VAT payer check'),
        invojka: no(),
        fakturoid: part(F_LITE),
        idoklad: yes(),
      },
    ],
  },
  {
    title: tr('Platby a odesílání', 'Payments and sending'),
    rows: [
      {
        what: tr('Odeslání faktury e-mailem', 'Sending the invoice by e-mail'),
        invojka: part(tr('Otevře předvyplněný e-mail ve vašem poštovním programu, PDF přiložíte sami', 'It opens a prefilled e-mail in your mail program; you attach the PDF yourself')),
        fakturoid: part(tr(`Přímo ze služby. PDF jako příloha ${F_LITE}`, `Straight from the service. The PDF as an attachment ${F_LITE}`)),
        idoklad: yes(tr('Přímo ze služby', 'Straight from the service')),
      },
      {
        what: tr('Upomínky', 'Reminders'),
        invojka: part(tr('Ručně: po splatnosti nabídne předvyplněnou upomínku', 'By hand: an overdue invoice offers a prefilled reminder')),
        fakturoid: part(tr(`Automatické ${F_DAY}`, `Automatic ${F_DAY}`)),
        idoklad: part(tr(`Automatické ${I_FAV}`, `Automatic ${I_FAV}`)),
      },
      {
        what: tr('Párování plateb z banky', 'Matching payments from the bank'), teaser: true,
        invojka: part(tr('Ze staženého výpisu (GPC, CAMT.053, CSV), vše v počítači. Samo se nic nestáhne', 'From a downloaded statement (GPC, CAMT.053, CSV), all on your computer. Nothing is fetched by itself')),
        fakturoid: part(tr(`Automaticky z e-mailů banky, ${F_DAY}`, `Automatic, from the bank's e-mails, ${F_DAY}`)),
        idoklad: part(tr(`Automaticky, ${I_FAV}`, `Automatic, ${I_FAV}`)),
      },
      {
        what: tr('Poděkování za platbu', 'Thank-you e-mail after payment'),
        invojka: no(),
        fakturoid: part(F_DAY),
        idoklad: part(I_FAV),
      },
      {
        what: tr('Platba kartou z faktury', 'Card payment from the invoice'),
        invojka: no(),
        fakturoid: part(tr(`GoPay a PayPal, ${F_MAX}`, `GoPay and PayPal, ${F_MAX}`)),
        idoklad: unknown,
      },
      {
        what: tr('Hotovost a dobírka', 'Cash and cash on delivery'),
        invojka: yes(),
        fakturoid: yes(),
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('Přehledy', 'Overviews'),
    rows: [
      {
        what: tr('Statistiky tržeb', 'Revenue statistics'),
        invojka: yes(tr('Měsíce, čtvrtletí, roky, meziroční srovnání', 'Months, quarters, years, year on year')),
        fakturoid: yes(),
        idoklad: yes(),
      },
      { what: tr('Největší odběratelé a dlužníci', 'Biggest customers and debtors'), invojka: yes(), fakturoid: yes(), idoklad: unknown },
      {
        what: tr('Přehled nákladů a zisku', 'Overview of expenses and profit'),
        invojka: no(tr('Náklady Invojka neeviduje', 'Invojka does not keep expenses')),
        fakturoid: part(F_DAY),
        idoklad: yes(),
      },
      {
        what: tr('Štítky', 'Tags'),
        invojka: yes(),
        fakturoid: part(F_DAY),
        idoklad: unknown,
      },
      {
        what: tr('Finanční plány', 'Financial plans'),
        invojka: no(),
        fakturoid: part(F_MAX),
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('Účetní, tým a propojení', 'Accountant, team and connections'),
    rows: [
      {
        what: tr('Přístup pro účetní', 'Access for the accountant'),
        invojka: no(tr('Účetní pošlete export', 'You send your accountant an export')),
        fakturoid: part(F_LITE),
        idoklad: yes(),
      },
      {
        what: tr('Export pro účetní', 'Export for the accountant'),
        invojka: yes(tr('Tabulka CSV, ISDOC a PDF za měsíc, čtvrtletí nebo rok', 'A CSV sheet, ISDOC and PDFs for a month, a quarter or a year')),
        fakturoid: part(tr(`Pohoda, Money S3, ABRA Flexi a další, Excel, XML, CSV, ${F_LITE}`, `Pohoda, Money S3, ABRA Flexi and others, Excel, XML, CSV, ${F_LITE}`)),
        idoklad: part(tr(`Money, Pohoda, Vario, ${I_BASIC}`, `Money, Pohoda, Vario, ${I_BASIC}`)),
      },
      {
        what: tr('Více uživatelů', 'Several users'),
        invojka: no(),
        fakturoid: part(tr('Jeden uživatel a účetní, další za příplatek', 'One user and an accountant, more for a fee')),
        idoklad: part(tr('1 zdarma, 2, 5 nebo 9 podle tarifu', '1 for free; 2, 5 or 9 depending on the plan')),
      },
      {
        what: tr('API', 'API'),
        invojka: no(tr('Není. Data jsou popsané soubory, které přečte skript i AI agent', 'None. The data are documented files that a script or an AI agent can read')),
        fakturoid: yes(tr('Ve všech tarifech, s měsíčním limitem', 'In every plan, with a monthly limit')),
        idoklad: part(I_FAV),
      },
      {
        what: tr('Propojení s e-shopy a dalšími službami', 'Connections to e-shops and other services'),
        invojka: no(),
        fakturoid: yes(tr('WooCommerce, PrestaShop, Make a další', 'WooCommerce, PrestaShop, Make and others')),
        idoklad: yes(tr('Přes katalog rozšíření', 'Through a catalogue of add-ons')),
      },
      {
        what: tr('Doplnění odběratele z ARES', 'Filling in a customer from ARES'),
        invojka: yes(),
        fakturoid: yes(),
        idoklad: yes(),
      },
      {
        what: tr('Import z Fakturoidu a iDokladu', 'Import from Fakturoid and iDoklad'),
        invojka: yes(),
        fakturoid: unknown,
        idoklad: unknown,
      },
    ],
  },
  {
    title: tr('Podpora', 'Support'),
    rows: [
      {
        what: tr('Zákaznická podpora', 'Customer support'),
        // The owner's wording (2026-11-29): "odpověď nikdo neslibuje" was needlessly negative; he fixes what is reported.
        invojka: part(tr('Chybu můžete nahlásit na GitHubu a autor ji vyřeší. Chat ani telefon nejsou', 'You can report a bug on GitHub and the author will fix it. No chat or phone')),
        fakturoid: yes(tr('Chat a e-mail ve všech tarifech', 'Chat and e-mail in every plan')),
        idoklad: yes(tr(`Písemně ve všech tarifech, telefon ${I_BASIC}`, `In writing in every plan, by phone ${I_BASIC}`)),
      },
    ],
  },
]

/** The short answer above the table: who each service suits. Both halves must stay as long as each other. */
/** How many parameters the table has. */
export const COUNT = GROUPS.reduce((n, g) => n + g.rows.length, 0)

/** The rows the home page shows above its link to the comparison. HONEST there too: as many rows where Invojka is
 *  behind as rows where it is ahead. */
export const TEASER = GROUPS.flatMap((g) => g.rows).filter((r) => r.teaser)

export const VERDICT = {
  invojka: {
    title: tr('Invojka vám sedne, když', 'Invojka suits you if'),
    points: [
      tr('chcete faktury jen u sebe, ne na cizím serveru', "you want your invoices with you, not on someone else's server"),
      tr('máte víc než 5 odběratelů a nechcete platit předplatné', 'you have more than 5 customers and do not want a subscription'),
      tr('fakturujete na počítači, sami, v Chromu nebo Edgi', 'you invoice on a computer, alone, in Chrome or Edge'),
      tr('stačí vám vydané faktury, přehledy a export pro účetní', 'issued invoices, statistics and an export for your accountant are enough'),
    ],
  },
  others: {
    title: tr('Fakturoid nebo iDoklad vám sedne víc, když', 'Fakturoid or iDoklad suits you better if'),
    points: [
      tr('fakturujete z telefonu nebo z více míst', 'you invoice from a phone or from several places'),
      tr('chcete, aby se platby párovaly a upomínky odesílaly samy', 'you want payments matched and reminders sent by themselves'),
      tr('potřebujete náklady, sklad, nabídky nebo přiznání k DPH', 'you need expenses, stock, quotes or the VAT return'),
      tr('pracujete v týmu, s účetní uvnitř služby nebo s e-shopem', 'you work in a team, with an accountant inside the service, or with an e-shop'),
      tr('chcete podporu, které můžete napsat nebo zavolat', 'you want support you can write to or call'),
    ],
  },
}
