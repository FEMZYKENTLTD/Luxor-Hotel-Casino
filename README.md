# Luxor Hotel & Casino — Official Information Website

A complete, production-ready static website for **Luxor Hotel & Casino**
(Las Vegas), built from the business's Google Maps listing only.

> **Proposal disclaimer:** This is a *proposed digital solution* by
> **KERIFEM DIGITAL VENTURES** — it is **not an approved client commission**.
> Every business fact presented comes exclusively from the supplied
> Google Maps listing (see [`docs/VERIFIED-INFORMATION.md`](docs/VERIFIED-INFORMATION.md)).

**Live site (Vercel):** https://luxor-hotel-casino.vercel.app
**Repository:** https://github.com/FEMZYKENTLTD/Luxor-Hotel-Casino
**GitHub Pages (prepared):** https://femzykentltd.github.io/Luxor-Hotel-Casino/ — one
Settings flip away, see [§6 Deployment](#6-deployment)

---

## 1. Verified business summary

| Field | Value (from the Google Maps listing) |
| --- | --- |
| Name | Luxor Hotel & Casino |
| Category | 4-star hotel · casino hotel |
| Address | 3900 S Las Vegas Blvd, Las Vegas, NV 89119 |
| Plus code | 3RWF+6H, Las Vegas, Nevada |
| Coordinates | 36.09551, −115.1760672 |
| Phone | (877) 386-4658 |
| Website | luxor.mgmresorts.com |
| Rating | 4.1 ★ from 106,314 reviews |
| Check-in / out | 3:00 PM / 11:00 AM |
| Description | 30-story pyramid with a 315,000-watt light beam, Egypt-themed casino resort on the south end of the Strip, 2 miles from Harry Reid International Airport |
| Amenities | 17 listed (free Wi-Fi, pool, spa, fitness, restaurant, bar, parking, airport shuttle, …) |

**Not published on the listing (deliberately absent from the site):** email
address, WhatsApp, hotel operating hours, company history, pricing, menus,
awards, staff, guest-feedback quotes. Full sourcing record:
[`docs/VERIFIED-INFORMATION.md`](docs/VERIFIED-INFORMATION.md).

---

## 2. Features

- **5 pages + 404** — Home, The Resort, Entertainment, Visit, Contact
- **Verified-only actions** — phone (`tel:`), official-site booking, Google
  directions/map, listing link. No invented forms, payments or bookings.
- **Premium design system** — “Obsidian & Gold”: Cinzel display + Inter body,
  dark/parchment alternating sections, lattice/beam brand motifs, gold accents
- **Motion** — scroll reveals, hero entrance, mobile menu choreography, gallery
  crossfades; all guarded by `prefers-reduced-motion`
- **Responsive navigation** — sticky header, full-screen mobile menu with
  focus-visible states, skip-to-content link
- **Interactive gallery** — prev/next + dots, keyboard operable, aria-live
  status
- **Copy-address control** with confirmation state
- **Embedded map** centred on the verified coordinates
- **SEO** — per-route titles/descriptions/canonical via `useSeo`, Open Graph,
  Twitter cards, JSON-LD `Hotel` entity, `sitemap.xml`, `robots.txt`
- **Static-only** — no backend, no database, no Supabase/Firebase/auth, no paid
  APIs, no fake server logic

---

## 3. Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript (strict) |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (CSS-first `@theme` tokens) |
| Animation | `motion` (Motion for React) |
| Icons | `lucide-react` |
| Routing | React Router 7 (static-host safe via `404.html` redirect) |
| QA | TypeScript, ESLint, custom link checker, axe-core in jsdom |

---

## 4. Getting started

```bash
# prerequisites: Node.js 22+
npm install
npm run dev            # http://localhost:5173/Luxor-Hotel-Casino/
```

The app is built with `base: '/Luxor-Hotel-Casino/'` for GitHub Pages project
hosting. For a different host, override the base:

```bash
VITE_BASE=/ npm run dev      # serve from the domain root
VITE_BASE=/ npm run build    # e.g. Netlify / Vercel / custom domain
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server with HMR |
| `npm run build` | Type-check + production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | `tsc -b` project type-check |
| `npm run lint` | ESLint (flat config) |
| `npm run check:links` | Link/destination/SEO consistency check on `dist/` |
| `npm run check:a11y` | axe-core + interaction tests in jsdom (`dist-qa/`) |
| `npm run qa` | Full pipeline: typecheck → lint → build → links → a11y |

---

## 5. Project structure

```
├── index.html                 # SEO meta, JSON-LD, fonts, SPA restore script
├── 404.html                   # (in public/) GitHub Pages SPA redirect
├── vite.config.ts             # production build (base = /Luxor-Hotel-Casino/)
├── vite.qa.config.ts          # classic-bundle build for jsdom QA harness
├── netlify.toml / vercel.json # alternative hosting configuration
├── .github/workflows/pages.yml# CI: typecheck, lint, build, links, deploy
├── docs/VERIFIED-INFORMATION.md # Phase 1 sourcing record (facts + gaps)
├── scripts/
│   ├── check-links.mjs        # destination allowlist + sitemap/SEO checks
│   └── check-a11y.mjs         # axe-core WCAG scan + interaction smoke tests
├── public/                    # favicon, robots, sitemap, og-image, images
└── src/
    ├── data/business.ts       # verified facts only (single source of truth)
    ├── lib/site.ts            # verified outbound destinations (allowlist)
    ├── lib/seo.ts             # per-route document metadata hook
    ├── components/            # Header, Footer, Reveal, gallery, map, CTA…
    └── pages/                 # Home, Resort, Entertainment, Visit, Contact, 404
```

---

## 6. Deployment

### GitHub Pages (preferred — prepared, one manual step pending)

The workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml)
type-checks, lints, builds, link-checks and deploys `dist/` on every push to
`main` or `arena/*`. Its **build job passes in CI**; the deploy job cannot
activate on its own because this repository's Pages site is currently in
**legacy “Deploy from a branch” mode** and the available GitHub token has no
Pages-write permission (API returns 403 for create/update/delete).

To activate (one click, repository admin):

1. GitHub → **Settings → Pages → Build and deployment → Source** → choose
   **GitHub Actions** → Save.
2. Re-run the failed “Deploy to GitHub Pages” run (or push any commit).
3. Site: `https://femzykentltd.github.io/Luxor-Hotel-Casino/`

Deep links work on static hosting through `public/404.html` (spa-github-pages
technique): unknown paths redirect into the SPA with the path preserved.

### Vercel (live)

Deployed and verified during handover:

- Project: `luxor-hotel-casino` (team `kerifem`), production branch `main`
- **Live URL: https://luxor-hotel-casino.vercel.app**
- Build: `npm ci && npm run build`, output `dist/`, `VITE_BASE=/`
- SPA rewrites + asset caching from `vercel.json`
- Auto-deploy on push is disabled on the Vercel project; redeploy from the
  Vercel dashboard or `vercel --prod` after connecting the CLI

### Netlify (alternative, config included — not deployed)

`netlify.toml` is included (build `npm run build`, publish `dist`, SPA
redirect). Set `VITE_BASE=/` in the Netlify build environment.

No domains were purchased, no new accounts were created (only the already
connected GitHub and Vercel integrations were used) and no credentials were
exposed.

---

## 7. Testing evidence

Run `npm run qa` — latest local run (2026-12-13):

- **Type check** — `tsc -b` clean (strict mode)
- **Lint** — ESLint clean, 0 errors/warnings
- **Production build** — Vite build clean (≈137 kB gzipped JS, 7 kB CSS)
- **Link check** — all internal routes, assets, sitemap/robots/JSON-LD
  consistency, and every external URL against the verified allowlist ✓
- **Accessibility (axe-core, WCAG 2.x A/AA + best-practice)** —
  **0 violations on all 6 routes** (colour-contrast rule disabled because
  jsdom does not render layout; palette contrast verified manually:
  gold `#C9A227` on obsidian ≈ 7:1, ink on parchment ≈ 15:1)
- **Interactions (scripted)** — mobile menu open/navigate/close, client-side
  routing, gallery next/prev/dots/wrap-around, copy-address + clipboard
  payload, per-page `<h1>`/title/alt/anchor audits ✓

### Known limitations

1. **No real-browser pass** — the sandbox has no browser and browser
   downloads are blocked; responsive behaviour was implemented with Tailwind
   breakpoints and reviewed in code, but not pixel-tested. Recommend a quick
   manual pass at 360 / 768 / 1280 px before launch.
2. **Colour contrast** not machine-verified (jsdom limitation above).
3. **Imagery is original AI-generated artwork** evoking the verified
   character of the property — it is *not* photography of the actual hotel.
   Replace with licensed property photography (the listing holds 271,156
   photos) for any production launch.
4. **Hours/venue times** are reproduced as displayed on the listing on
   2026-12-13 and may change; the site says so inline.
5. **No email/WhatsApp** — none are published on the listing, so none exist
   on the site by design.
6. Third-party embeds (Google Maps iframe, Google Fonts) require internet
   access at view time; the site remains usable if they are blocked.

---

## 8. Verification & compliance

- Sole factual source: `https://maps.app.goo.gl/NQ3q3MYmxpPQab4e9`
  (resolved to the Luxor Hotel & Casino place listing).
- Outbound destinations are restricted to an explicit allowlist in
  `src/lib/site.ts`, enforced by `scripts/check-links.mjs`.
- No backend, database, authentication, paid API or simulated server
  functionality exists in this repository.

*Prepared by KERIFEM DIGITAL VENTURES — proposed solution, not an approved
client commission.*
