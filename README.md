# Invojka

Create and analyse invoices in your browser. Your data stays on your computer as plain JSON files in a folder you choose. There's no account, no cloud and no database.

- Invoices in Czech or English, for VAT payers and non-payers, with multiple lines, VAT summary and reverse charge
- PDF with a QR Platba payment code, saved into your folder
- Overdue tracking, and revenue by month and by year
- Foreign-currency invoices converted to CZK (ECB rates automatically, ČNB rates from their yearly file, or entered by hand)
- Import from a previous invoicing service's CSV export

## Using it

1. Open `invojka.html` in **Chrome or Edge** (double-click it).
2. Click **Choose data folder** and pick an empty folder, or one that already holds Invojka data. A folder synced by Google Drive or OneDrive gives you a backup for free. Work in it on one computer at a time and let the sync finish before you open it on another: Invojka notices a file that changed elsewhere and asks, but two computers saving at the same moment end with the sync service's conflict copy.
3. Fill in your details and VAT status, and optionally import CSV files.

On the next launch, one click reconnects to the same folder.

The folder contains `settings.json`, `customers.json`, `invoices.json` and `pdf/<year>/…pdf`. You can back them up, keep them in version control, or read them in any editor.

**Privacy:** no invoice data ever leaves your computer. The app makes two kinds of network requests, both only when you ask:

- **Exchange rates** (European Central Bank data): sends a currency code and dates, when you fetch a rate or issue a foreign-currency invoice without one.
- **ARES company lookup** (the Czech business register): sends the IČ or the name you typed into the lookup, to fill in a company's details.

## Developing

```
npm install
npm run dev      # development server
npm test         # unit tests
npm run build    # produces dist/invojka.html
```

Documentation: [docs/](docs/README.md).
