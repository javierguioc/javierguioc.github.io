// Writes the résumé's PDF and the link preview's image into public/, with the Chrome of this computer.
// Run it after changing the data in src/data: `npm run assets`.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resumeHtml } from '../src/machine.ts'

const chrome = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((path) => path && existsSync(path))
if (!chrome) throw new Error('Chrome not found: set CHROME to its path')

const inPublic = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url))
const dir = mkdtempSync(join(tmpdir(), 'assets-'))
const run = (...args) => execFileSync(chrome, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(dir, 'chrome')}`, ...args], { stdio: 'ignore' })
try {
  const html = join(dir, 'resume.html')
  writeFileSync(html, resumeHtml())
  run('--no-pdf-header-footer', `--print-to-pdf=${inPublic('Javier-Guio-Resume.pdf')}`, pathToFileURL(html).href)
  const pages = readFileSync(inPublic('Javier-Guio-Resume.pdf'), 'latin1').match(/\/Type \/Page\b/g)?.length
  if (pages !== 1) throw new Error(`the résumé takes ${pages} pages, not one`)
  run('--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${inPublic('og.png')}`, new URL('./og.html', import.meta.url).href)
  for (const f of ['Javier-Guio-Resume.pdf', 'og.png']) console.log(f, statSync(inPublic(f)).size, 'bytes')
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
