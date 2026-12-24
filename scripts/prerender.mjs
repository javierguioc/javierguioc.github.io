// Finishes dist/ after both builds (`npm run build`): puts the page's HTML and its structured data in
// index.html, so crawlers and link previews that run no JavaScript read all of it, and writes
// llms.txt and the sitemap from the same data.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

const { render, jsonLd, llmsTxt } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))
const dist = new URL('../dist/', import.meta.url)
const today = new Date().toISOString().slice(0, 10)
const font = readdirSync(new URL('assets/', dist)).find((f) => /latin-wght-normal.*\.woff2$/.test(f))
if (!font) throw new Error('the page font is not in dist/assets')

let page = readFileSync(new URL('index.html', dist), 'utf8')
const fill = (mark, text) => {
  if (!page.includes(mark)) throw new Error(`dist/index.html has no ${mark}`)
  page = page.replace(mark, () => text)
}
fill('<div id="root"></div>', `<div id="root">${render()}</div>`)
fill('<!-- structured data -->', `<script type="application/ld+json">${jsonLd(today)}</script>`)
fill('<!-- font -->', `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`)
writeFileSync(new URL('index.html', dist), page)

writeFileSync(new URL('llms.txt', dist), llmsTxt())
writeFileSync(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://javierguioc.github.io/</loc><lastmod>${today}</lastmod></url>
  <url><loc>https://javierguioc.github.io/Javier-Guio-Resume.pdf</loc><lastmod>${today}</lastmod></url>
</urlset>
`,
)
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true })
console.log('wrote dist/index.html, llms.txt and sitemap.xml')
