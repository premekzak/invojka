// Photographs scripts/og-image.html with the computer's own Chrome or Edge into website/public/og-cs.png and og-en.png,
// the pictures shown beside a shared link (docs/website.md#sharing). Run it after changing that page: node scripts/og-image.mjs
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]
const browser = BROWSERS.find((path) => path && existsSync(path))
if (!browser) throw new Error('No Chrome or Edge found; set CHROME_PATH to one.')

const page = pathToFileURL(fileURLToPath(new URL('./og-image.html', import.meta.url))).href
const out = fileURLToPath(new URL('../website/public/', import.meta.url))
mkdirSync(out, { recursive: true })

for (const lang of ['cs', 'en']) {
  const file = `${out}og-${lang}.png`
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${file}`, `${page}?lang=${lang}`,
  ], { stdio: 'ignore' })
  console.log(file)
}
