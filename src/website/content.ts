import { tr } from './locale'

/* What the page says about each scene, shared by both designs of the page (variant.ts), so they cannot drift apart.
   `title` is the heading of the original design; `claim` is the shorter, louder one of the second design. */

export type Caption = { title: string; text: string }
export type FeatureText = { title: string; claim: string; lead: string; captions: Caption[] }

/** The invoice scene at the top of the page. */
export const INVOICE_CAPTIONS: Caption[] = [
  { title: tr('Vyberete odběratele', "Pick the customer"), text: tr('Stačí pár písmen. U každého vidíte poslední fakturu a jestli vám něco dluží.', "A few letters are enough. Each one shows their last invoice and whether they owe you anything.") },
  { title: tr('Položky už tam jsou', "The lines are already there"), text: tr('Předvyplní se podle minulé faktury. Změníte jen to, co je tentokrát jinak.', "They are prefilled from the last invoice. You change only what is different this time.") },
  { title: tr('Zkontrolujete a vystavíte', "Check and issue"), text: tr('Uvidíte hotové PDF s QR platbou. Po vystavení se uloží do vaší složky.', "You see the finished PDF with a QR payment code. Once issued, it is saved to your folder.") },
]

export const INSTALL: FeatureText = {
  title: tr('Žádná instalace, žádná registrace', "No installation, no sign-up"),
  claim: tr('Žádná instalace. Žádná registrace.', "No installation. No sign-up."),
  lead: tr('Invojka je jeden soubor, který otevřete v prohlížeči. Data ukládá do složky, kterou jí ukážete, a nikam jinam.', "Invojka is one file that you open in your browser. It saves its data to the folder you show it, and nowhere else."),
  captions: [
    { title: tr('Stáhnete jeden soubor', "Download one file"), text: tr('Nic se neinstaluje. Soubor otevřete dvojklikem v Chromu nebo Edgi.', "Nothing is installed. Double-click the file to open it in Chrome or Edge.") },
    { title: tr('Vyberete složku pro data', "Choose a folder for the data"), text: tr('Založíte si novou, třeba v Dokumentech. Když ji máte na OneDrivu nebo Disku Google, je to zároveň záloha.', "Make a new one, in Documents for example. If it is on OneDrive or Google Drive, it is your backup too.") },
    { title: tr('Řeknete, jak začínáte', "Say how you are starting"), text: tr('Invojka vás provede nastavením a můžete vystavit první fakturu.', "Invojka takes you through the setup and you can issue your first invoice.") },
  ],
}

export const STATS: FeatureText = {
  title: tr('Víte, jak se vám daří', "Know how you are doing"),
  claim: tr('Víte, jak se vám daří.', "Know how you are doing."),
  lead: tr('Statistiky se počítají samy z faktur, které vystavíte. Žádné přepisování do tabulek.', "The statistics work themselves out from the invoices you issue. No copying into spreadsheets."),
  captions: [
    { title: tr('Tržby měsíc po měsíci', "Revenue month by month"), text: tr('Každý měsíc stojí vedle stejného měsíce loni, takže hned vidíte, jestli rostete.', "Each month stands beside the same month last year, so you see at once whether you are growing.") },
    { title: tr('Všechny roky najednou', "All the years at once"), text: tr('Jedním klikem přepnete na roky a máte přehled od první faktury.', "One click switches to years, back to your first invoice.") },
    { title: tr('Největší odběratelé', "Biggest customers"), text: tr('Kdo tvoří jakou část tržeb a za kolik dní obvykle platí.', "Who makes up what share of your revenue and how many days they usually take to pay.") },
  ],
}

export const FILES: FeatureText = {
  title: tr('Vaše data jsou vaše soubory', "Your data are your files"),
  claim: tr('Vaše data. Vaše soubory.', "Your data. Your files."),
  lead: tr('Invojka nemá server ani účet. Faktury leží ve složce ve vašem počítači a nikdo jiný k nim nemá přístup.', "Invojka has no server and no account. The invoices sit in a folder on your computer and nobody else can reach them."),
  captions: [
    { title: tr('Vystavíte fakturu', "Issue an invoice"), text: tr('Její PDF se hned uloží do vaší složky.', "Its PDF is saved to your folder straight away.") },
    { title: tr('Váš disk ji zazálohuje', "Your drive backs it up"), text: tr('Když složku máte na Disku Google nebo OneDrivu, synchronizuje se sama. Invojka sama nic na internet nenahrává.', "If the folder is on Google Drive or OneDrive, it syncs by itself. Invojka itself uploads nothing.") },
    { title: tr('Jsou to obyčejné soubory', "They are ordinary files"), text: tr('PDF a čitelné soubory s daty. Zůstanou vám, i kdyby Invojka jednou skončila.', "PDFs and readable data files. They stay yours even if Invojka came to an end one day.") },
  ],
}

/** Drives that sync a folder on the computer, which is all Invojka needs from them. */
export const DRIVES = [tr('Disk Google', "Google Drive"), 'OneDrive', 'Dropbox']
export const DRIVES_ABOVE = tr('Složku s fakturami můžete mít na disku, který už používáte', "Keep the folder with your invoices on the drive you already use")
export const DRIVES_BELOW = tr('Nebo jen v počítači, bez jakéhokoli disku.', "Or only on your computer, with no drive at all.")

export const CLOSING = {
  title: tr('Vyzkoušejte Invojku', "Try Invojka"),
  claim: tr('Vyzkoušejte Invojku.', "Try Invojka."),
  lead: tr('Jeden soubor, žádná registrace. Když vám nesedne, prostě ho smažete.', "One file, no sign-up. If it is not for you, just delete it."),
  browsers: tr('Pro Chrome a Edge na počítači.', "For Chrome and Edge on a computer."),
}
