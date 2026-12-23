// Puts the page's HTML inside dist/index.html, so crawlers and link previews that run no JavaScript
// read all of it. Runs after both builds (`npm run build`).
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))
const file = new URL('../dist/index.html', import.meta.url)
const page = readFileSync(file, 'utf8')
const empty = '<div id="root"></div>'
if (!page.includes(empty)) throw new Error('dist/index.html has no empty root')
writeFileSync(file, page.replace(empty, () => `<div id="root">${render()}</div>`))
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true })
console.log('prerendered dist/index.html')
