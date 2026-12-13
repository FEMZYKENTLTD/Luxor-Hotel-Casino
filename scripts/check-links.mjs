/**
 * Link & destination checker for the Luxor Hotel & Casino static site.
 *
 * Verifies that:
 *  1. every asset referenced by dist/index.html exists in dist/
 *  2. every external URL used anywhere in the source is on the verified
 *     allowlist (see docs/VERIFIED-INFORMATION.md §9)
 *  3. no mailto:/WhatsApp actions exist (none are published on the listing)
 *  4. internal route links match the router's route table
 *  5. sitemap.xml / robots.txt are consistent with the deployed routes
 *  6. required static files (favicon, 404, og-image) are present
 *
 * Usage: node scripts/check-links.mjs   (run `npm run build` first)
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const src = join(root, 'src')

const SITE_URL = 'https://femzykentltd.github.io/Luxor-Hotel-Casino'
const BASE = '/Luxor-Hotel-Casino/'

/** Must mirror the routes declared in src/App.tsx (checked below). */
const ROUTES = ['/', '/resort', '/entertainment', '/visit', '/contact']

const ALLOWED_HOSTS = new Set([
  'femzykentltd.github.io',
  'luxor.mgmresorts.com',
  'www.google.com',
  'google.com',
  'maps.app.goo.gl',
  'maps.google.com',
  'www.gstatic.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'www.sitemaps.org',
  'schema.org',
  'sitemaps.org',
])

const ALLOWED_TEL = new Set(['tel:+18773864658'])

const errors = []
const notes = []
const fail = (msg) => errors.push(msg)

/* ---------------------------------------------------------------- 1. dist */
if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found — run `npm run build` first.')
  process.exit(1)
}

const indexHtml = readFileSync(join(dist, 'index.html'), 'utf8')

const refRegex = /(?:src|href)="([^"]+)"/g
for (const match of indexHtml.matchAll(refRegex)) {
  const ref = match[1]
  if (ref.startsWith('http')) {
    try {
      const host = new URL(ref).hostname
      if (!ALLOWED_HOSTS.has(host)) fail(`index.html references disallowed host: ${ref}`)
    } catch {
      fail(`index.html has unparseable URL: ${ref}`)
    }
  } else if (ref.startsWith('tel:')) {
    if (!ALLOWED_TEL.has(ref)) fail(`index.html has unexpected tel: link: ${ref}`)
  } else if (ref.startsWith('mailto:')) {
    fail(`index.html contains a mailto: link (no email is published): ${ref}`)
  } else if (ref.startsWith('#')) {
    // in-page anchors are fine
  } else if (ref.startsWith(BASE)) {
    const rel = ref.slice(BASE.length).split('?')[0]
    if (rel && !existsSync(join(dist, rel))) fail(`dist missing asset: ${rel}`)
  } else if (ref.startsWith('/')) {
    fail(`index.html reference not under base ${BASE}: ${ref}`)
  }
}
notes.push('dist/index.html references resolve')

/* ------------------------------------------------------- 2. required files */
const requiredFiles = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'favicon.svg',
  'og-image.jpg',
]
for (const file of requiredFiles) {
  if (!existsSync(join(dist, file))) fail(`dist missing required file: ${file}`)
}
if (existsSync(join(dist, 'robots.txt'))) {
  const robots = readFileSync(join(dist, 'robots.txt'), 'utf8')
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
    fail('robots.txt does not point at the expected sitemap URL')
  } else {
    notes.push('robots.txt declares the correct sitemap')
  }
}

/* -------------------------------------------- 3. external URLs in source */
function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walk(full))
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full)
  }
  return out
}

const sourceFiles = [...walk(src), join(root, 'index.html'), join(root, 'public', '404.html')]
const urlRegex = /https?:\/\/[^\s"'`<>\\)]+/g
const telRegex = /tel:[+\d-]+/g
// React Router links: JSX <Link to="…"> and data objects { to: '…' } —
// raw asset hrefs are checked elsewhere.
const toRegex = /\bto[=:]\s*["'](\/[^"']*)["']/g

const foundHosts = new Set()
const internalLinks = new Set()

for (const file of sourceFiles) {
  const text = readFileSync(file, 'utf8')
  const rel = file.slice(root.length + 1)

  for (const m of text.matchAll(urlRegex)) {
    let url = m[0]
    // Trim trailing punctuation from template literals.
    url = url.replace(/[.,;]+$/, '')
    let parsed
    try {
      parsed = new URL(url)
    } catch {
      fail(`${rel}: unparseable URL literal: ${url}`)
      continue
    }
    if (!ALLOWED_HOSTS.has(parsed.hostname)) {
      fail(`${rel}: disallowed external host "${parsed.hostname}" in ${url}`)
    } else {
      foundHosts.add(parsed.hostname)
    }
  }

  for (const m of text.matchAll(telRegex)) {
    if (!ALLOWED_TEL.has(m[0])) fail(`${rel}: unexpected tel: link ${m[0]}`)
  }

  if (/mailto:/i.test(text)) fail(`${rel}: contains mailto: (no published email)`)

  for (const m of text.matchAll(toRegex)) {
    const path = m[1]
    if (path.startsWith(BASE)) {
      internalLinks.add(path.slice(BASE.length - 1))
    } else {
      internalLinks.add(path)
    }
  }
}

/* ----------------------------------------------- 4. internal route links */
const appTsx = readFileSync(join(src, 'App.tsx'), 'utf8')
const routerRoutes = new Set()
if (/<Route\s+index\b/.test(appTsx)) routerRoutes.add('/')
for (const m of appTsx.matchAll(/path="([^"]+)"/g)) {
  routerRoutes.add(m[1] === '*' ? '/404' : `/${m[1].replace(/^\//, '')}`)
}
for (const route of ROUTES) {
  if (!routerRoutes.has(route)) fail(`route table mismatch: App.tsx is missing "${route}"`)
}
if (routerRoutes.size !== ROUTES.length + 1) {
  fail(
    `route table mismatch: App.tsx declares [${[...routerRoutes].join(', ')}] expected [${[...ROUTES, '/404'].join(', ')}]`,
  )
} else {
  notes.push(`router routes match: ${ROUTES.join(', ')} (+404)`)
}

for (const link of internalLinks) {
  if (link === '/404') continue
  if (!ROUTES.includes(link)) fail(`internal link to unknown route: ${link}`)
}
notes.push(`internal links checked: ${internalLinks.size}`)

/* --------------------------------------------------------- 5. sitemap */
if (existsSync(join(dist, 'sitemap.xml'))) {
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  if (locs.length === 0) fail('sitemap.xml contains no <loc> entries')
  for (const loc of locs) {
    if (!loc.startsWith(`${SITE_URL}/`)) {
      fail(`sitemap.xml loc outside site URL: ${loc}`)
      continue
    }
    const path = loc.slice(SITE_URL.length) || '/'
    if (!ROUTES.includes(path)) fail(`sitemap.xml lists unknown route: ${path}`)
  }
  for (const route of ROUTES) {
    const expected = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
    if (!locs.includes(expected)) fail(`sitemap.xml missing route: ${expected}`)
  }
  if (errors.length === 0 || locs.length === ROUTES.length) {
    notes.push(`sitemap.xml lists all ${ROUTES.length} routes`)
  }
}

/* ------------------------------------- 6. images referenced by components */
const imageRefs = new Set()
for (const file of walk(src)) {
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(/['"](images\/[\w.-]+)['"]/g)) imageRefs.add(m[1])
}
for (const ref of imageRefs) {
  if (!existsSync(join(dist, ref))) fail(`dist missing referenced image: ${ref}`)
}
notes.push(`image assets checked: ${imageRefs.size}`)

/* ----------------------------------------------------------- 7. SEO meta */
for (const tag of ['og:title', 'og:description', 'og:image', 'twitter:card']) {
  if (!indexHtml.includes(`property="${tag}"`) && !indexHtml.includes(`name="${tag}"`)) {
    fail(`index.html missing meta tag: ${tag}`)
  }
}
if (!/<title>[^<]+<\/title>/.test(indexHtml)) fail('index.html missing <title>')
if (!indexHtml.includes('name="description"')) fail('index.html missing meta description')
const ldMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
if (!ldMatch) {
  fail('index.html missing JSON-LD structured data')
} else {
  try {
    const ld = JSON.parse(ldMatch[1])
    if (ld['@type'] !== 'Hotel' || ld.name !== 'Luxor Hotel & Casino') {
      fail('JSON-LD structured data is not the expected Hotel entity')
    } else {
      notes.push('JSON-LD Hotel entity parses and matches the business')
    }
  } catch (e) {
    fail(`JSON-LD is not valid JSON: ${e.message}`)
  }
}

/* ----------------------------------------------------------- report */
console.log('\n=== Link & destination check ===')
for (const n of notes) console.log(`  ✓ ${n}`)
console.log(`  ✓ allowed external hosts seen: ${[...foundHosts].sort().join(', ')}`)
if (errors.length) {
  console.log('\nFAILURES:')
  for (const e of errors) console.log(`  ✗ ${e}`)
  process.exit(1)
}
console.log('\nAll link checks passed.')
