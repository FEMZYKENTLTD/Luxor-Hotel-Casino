/**
 * Accessibility & interaction QA for the built static site.
 *
 * Loads every route of `dist/` in jsdom (with light polyfills), runs axe-core
 * (WCAG 2.x A/AA + best-practice, colour-contrast excluded because jsdom does
 * not render layout) and performs scripted smoke tests of the key
 * interactions: mobile menu, client-side navigation, gallery controls and the
 * copy-address button. External resources (fonts, map iframe) are blocked.
 *
 * Usage: node scripts/check-a11y.mjs   (run `npm run build` first)
 */
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import jsdomPkg from 'jsdom'
import axe from 'axe-core'

const { JSDOM, VirtualConsole, requestInterceptor } = jsdomPkg

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
// QA harness serves the classic-bundle build (jsdom cannot run module scripts).
const dist = join(root, 'dist-qa')
const BASE_PATH = '/Luxor-Hotel-Casino'

const ROUTES = [
  { path: '/', name: 'Home' },
  { path: '/resort', name: 'The Resort' },
  { path: '/entertainment', name: 'Entertainment' },
  { path: '/visit', name: 'Visit' },
  { path: '/contact', name: 'Contact' },
  { path: '/definitely-not-a-page', name: '404' },
]

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
}

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist-qa/index.html not found — run `npm run build:qa` first.')
  process.exit(1)
}

/** jsdom executes classic scripts only — swap the module tag for a deferred
 *  classic tag so it still runs after <body> is parsed. */
function htmlForJsdom(file) {
  return readFileSync(file, 'utf8').replace(
    /<script type="module" crossorigin/g,
    '<script defer',
  )
}

/* ------------------------------------------------------- static server */
const server = createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    let file = null
    if (pathname === BASE_PATH || pathname === `${BASE_PATH}/`) {
      file = join(dist, 'index.html')
    } else if (pathname.startsWith(`${BASE_PATH}/`)) {
      const rel = pathname.slice(BASE_PATH.length + 1)
      const candidate = join(dist, rel)
      if (candidate.startsWith(dist) && existsSync(candidate) && statSync(candidate).isFile()) {
        file = candidate
      } else {
        file = join(dist, 'index.html') // SPA fallback (mirrors 404.html behaviour)
      }
    }
    if (!file) {
      res.writeHead(404, { 'content-type': 'text/plain' })
      res.end('outside base path')
      return
    }
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' })
    res.end(file.endsWith('.html') ? htmlForJsdom(file) : readFileSync(file))
  } catch (err) {
    res.writeHead(500, { 'content-type': 'text/plain' })
    res.end(String(err))
  }
})

await new Promise((r) => server.listen(0, '127.0.0.1', r))
const port = server.address().port
const origin = `http://127.0.0.1:${port}`

/* ------------------------------------------------------------ jsdom bits */
/** Load local resources only; block Google Fonts, the map iframe, etc. */
const localOnlyInterceptor = requestInterceptor((request) => {
  if (!request.url.startsWith(origin)) {
    return new Response('', { status: 404, statusText: 'blocked by QA harness' })
  }
  return undefined // let local requests proceed normally
})

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function waitFor(check, { timeout = 15000, interval = 120, label = 'condition' } = {}) {
  const start = Date.now()
  for (;;) {
    const value = check()
    if (value) return value
    if (Date.now() - start > timeout) return null
    await sleep(interval)
  }
}

function makeVirtualConsole(sink) {
  const vc = new VirtualConsole()
  // Ignore expected noise: blocked external resources and jsdom CSS parsing
  // limitations (Tailwind output uses modern syntax jsdom's parser predates).
  vc.on('jsdomError', (err) => {
    const type = err?.type ?? 'error'
    if (type === 'css-parsing' || type === 'resource-loading') return
    if (type === 'not-implemented' && /navigation/i.test(String(err.message))) return
    sink.push(`${type}: ${err?.message ?? err}`)
  })
  vc.on('error', (...args) => {
    const msg = args.map(String).join(' ')
    if (!/Could not parse CSS|Not implemented/i.test(msg)) sink.push(msg)
  })
  return vc
}

function installPolyfills(window, clipboardWrites) {
  // Reduced motion = true → motion components render final state immediately.
  window.matchMedia = (query) => ({
    matches: /prefers-reduced-motion/.test(query),
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false
    },
  })

  window.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback
    }
    observe(target) {
      this.callback(
        [{ target, isIntersecting: true, intersectionRatio: 1, time: Date.now() }],
        this,
      )
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  }

  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  window.scrollTo = () => {}
  window.Element.prototype.scrollIntoView = () => {}

  // jsdom has no Web Animations API — stub it for motion.
  if (!window.Element.prototype.animate) {
    window.Element.prototype.animate = () => ({
      cancel() {},
      finish() {},
      play() {},
      pause() {},
      reverse() {},
      onfinish: null,
      oncancel: null,
      finished: Promise.resolve(),
      playState: 'finished',
      currentTime: 0,
      startTime: 0,
      effect: null,
      timeline: null,
    })
  }

  // jsdom has no canvas implementation; axe-core probes getContext() when
  // measuring icon ligatures. A width-0 stub short-circuits that path and
  // avoids jsdom "not implemented" noise.
  window.HTMLCanvasElement.prototype.getContext = function getContextStub() {
    return {
      canvas: this,
      font: '',
      textAlign: '',
      textBaseline: '',
      fillStyle: '',
      measureText: () => ({ width: 0 }),
      fillText() {},
      clearRect() {},
      fillRect() {},
      getImageData: () => ({ data: new Uint8ClampedArray(4) }),
    }
  }

  Object.defineProperty(window.navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: async (text) => {
        clipboardWrites.push(text)
        return undefined
      },
    },
  })
}

async function openPage(path) {
  const pageErrors = []
  const clipboardWrites = []
  const url = `${origin}${BASE_PATH}${path === '/' ? '/' : path}`
  const dom = await JSDOM.fromURL(url, {
    runScripts: 'dangerously',
    resources: { interceptors: [localOnlyInterceptor] },
    pretendToBeVisual: true,
    virtualConsole: makeVirtualConsole(pageErrors),
    beforeParse(window) {
      installPolyfills(window, clipboardWrites)
    },
  })

  const ready = await waitFor(
    () => {
      const rootEl = dom.window.document.getElementById('root')
      return rootEl && rootEl.firstElementChild && dom.window.document.querySelector('main')
    },
    { label: `render ${path}` },
  )
  if (!ready) {
    throw new Error(
      `App did not render at ${path}. Page errors: ${pageErrors.join(' | ') || 'none'}`,
    )
  }
  return { dom, window: dom.window, document: dom.window.document, pageErrors, clipboardWrites }
}

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']

async function runAxe(document, window) {
  window.eval(axe.source)
  const results = await window.eval(`axe.run(document, {
    runOnly: { type: 'tag', values: ${JSON.stringify(AXE_TAGS)} },
    rules: { 'color-contrast': { enabled: false } }
  })`)
  return results.violations ?? []
}

/* ------------------------------------------------------------- checks */
const failures = []
const passes = []
const ok = (msg) => passes.push(msg)
const bad = (msg) => failures.push(msg)

console.log('\n=== Accessibility & interaction check (jsdom + axe-core) ===\n')

for (const route of ROUTES) {
  const { dom, window, document, pageErrors } = await openPage(route.path)
  const label = route.name

  // --- structural checks
  const h1s = document.querySelectorAll('h1')
  if (h1s.length !== 1) bad(`${label}: expected exactly 1 <h1>, found ${h1s.length}`)
  else ok(`${label}: exactly one <h1>`)

  if (!document.title || document.title.length < 10) bad(`${label}: missing document title`)
  else ok(`${label}: title "${document.title.slice(0, 60)}…"`)

  if (!document.querySelector('a[href="#main-content"]')) {
    bad(`${label}: skip-to-content link missing`)
  }

  const imgs = [...document.querySelectorAll('img')]
  const missingAlt = imgs.filter((img) => !img.hasAttribute('alt'))
  if (missingAlt.length) bad(`${label}: ${missingAlt.length} <img> without alt attribute`)
  else ok(`${label}: all ${imgs.length} images have alt text`)

  const iframes = [...document.querySelectorAll('iframe')]
  const missingTitle = iframes.filter((f) => !f.getAttribute('title'))
  if (missingTitle.length) bad(`${label}: iframe without title`)

  // --- anchor audit
  const anchors = [...document.querySelectorAll('a[href]')]
  for (const a of anchors) {
    const href = a.getAttribute('href')
    if (href.startsWith('http')) {
      const host = new URL(href).hostname
      const allowed = [
        'luxor.mgmresorts.com',
        'www.google.com',
        'google.com',
        'maps.app.goo.gl',
        'maps.google.com',
        'femzykentltd.github.io',
      ]
      if (!allowed.includes(host)) bad(`${label}: anchor to disallowed host ${host}`)
      if (a.target === '_blank' && !/noopener/.test(a.rel)) {
        bad(`${label}: target=_blank without rel=noopener (${href})`)
      }
    } else if (href.startsWith('mailto:')) {
      bad(`${label}: mailto link present (no published email)`)
    } else if (href.startsWith('tel:') && href !== 'tel:+18773864658') {
      bad(`${label}: unexpected tel link ${href}`)
    }
  }
  ok(`${label}: ${anchors.length} anchors audited`)

  // --- axe
  try {
    const violations = await runAxe(document, window)
    if (violations.length === 0) {
      ok(`${label}: axe-core — 0 violations`)
    } else {
      for (const v of violations) {
        bad(
          `${label}: axe[${v.impact}] ${v.id} — ${v.help} (nodes: ${v.nodes
            .slice(0, 3)
            .map((n) => n.target.join(' '))
            .join(' | ')})`,
        )
      }
    }
  } catch (err) {
    bad(`${label}: axe run failed — ${err.message}`)
  }

  const realErrors = pageErrors.filter((e) => !/favicon/i.test(e))
  if (realErrors.length) bad(`${label}: page errors — ${realErrors.join(' | ')}`)

  dom.window.close()
}

/* ------------------------------------------- interaction: mobile menu */
{
  const { dom, window, document } = await openPage('/')
  const toggle = document.querySelector('button[aria-controls="mobile-menu"]')
  if (!toggle) {
    bad('Menu: toggle button with aria-controls="mobile-menu" not found')
  } else {
    if (toggle.getAttribute('aria-expanded') !== 'false') {
      bad('Menu: initial aria-expanded is not "false"')
    }
    toggle.click()
    const opened = await waitFor(() => document.getElementById('mobile-menu'), {
      label: 'menu open',
    })
    if (!opened) bad('Menu: overlay did not open after click')
    else if (toggle.getAttribute('aria-expanded') !== 'true') {
      bad('Menu: aria-expanded did not switch to "true"')
    } else ok('Menu: opens on tap, aria-expanded="true"')

    const resortLink = document.querySelector('#mobile-menu a[href$="/resort"]')
    if (!resortLink) bad('Menu: resort link missing inside overlay')
    else {
      resortLink.click()
      const navigated = await waitFor(
        () => window.location.pathname.endsWith('/resort') && !document.getElementById('mobile-menu'),
        { label: 'menu navigation' },
      )
      if (!navigated) {
        bad(
          `Menu: navigation failed (path=${window.location.pathname}, menu present=${!!document.getElementById('mobile-menu')})`,
        )
      } else if (!document.querySelector('main h1')) {
        bad('Menu: destination page did not render after navigation')
      } else {
        ok('Menu: link navigates to /resort client-side and closes the overlay')
      }
    }
  }
  dom.window.close()
}

/* ---------------------------------------- interaction: gallery controls */
{
  const { dom, document } = await openPage('/resort')
  const next = document.querySelector('button[aria-label="Next image"]')
  const prev = document.querySelector('button[aria-label="Previous image"]')
  if (!next || !prev) {
    bad('Gallery: previous/next controls missing')
  } else {
    next.click()
    const advanced = await waitFor(
      () => document.querySelector('button[aria-label^="Show image 2"][aria-current="true"]'),
      { label: 'gallery next' },
    )
    if (!advanced) bad('Gallery: next control did not advance the slide')
    else ok('Gallery: next control advances to slide 2')

    const firstDot = document.querySelector('button[aria-label^="Show image 1"]')
    firstDot?.click()
    const wrapped = await waitFor(
      () => document.querySelector('button[aria-label^="Show image 1"][aria-current="true"]'),
      { label: 'gallery dot' },
    )
    if (!wrapped) bad('Gallery: dot control did not select slide 1')
    else ok('Gallery: dot controls select a slide')

    prev.click()
    const wentBack = await waitFor(
      () => document.querySelector('button[aria-label^="Show image 5"][aria-current="true"]'),
      { label: 'gallery wrap-back' },
    )
    if (!wentBack) bad('Gallery: previous control did not wrap to last slide')
    else ok('Gallery: previous control wraps around (1 → 5)')
  }
  dom.window.close()
}

/* ------------------------------------------ interaction: copy address */
{
  const { dom, document, clipboardWrites } = await openPage('/visit')
  const btn = [...document.querySelectorAll('button')].find((b) =>
    /Copy address/i.test(b.textContent ?? ''),
  )
  if (!btn) {
    bad('Copy address: button not found on /visit')
  } else {
    btn.click()
    const copied = await waitFor(() => /Address copied/i.test(document.body.textContent), {
      label: 'copy feedback',
    })
    if (!copied) bad('Copy address: no confirmation shown after click')
    else ok('Copy address: confirmation state shown after click')

    if (clipboardWrites[0] !== '3900 S Las Vegas Blvd, Las Vegas, NV 89119') {
      bad(
        `Copy address: clipboard payload wrong — ${JSON.stringify(clipboardWrites[0] ?? null)}`,
      )
    } else {
      ok('Copy address: clipboard receives the verified address')
    }
  }
  dom.window.close()
}

/* ------------------------------------------------------------- report */
console.log('PASSES:')
for (const p of passes) console.log(`  ✓ ${p}`)
if (failures.length) {
  console.log('\nFAILURES:')
  for (const f of failures) console.log(`  ✗ ${f}`)
}
console.log(
  `\n${passes.length} passed, ${failures.length} failed.`,
)

server.close()
process.exit(failures.length ? 1 : 0)
