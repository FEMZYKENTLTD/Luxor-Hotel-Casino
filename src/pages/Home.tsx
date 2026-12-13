import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Gamepad2,
  Landmark,
  MapPin,
  Mic,
  Navigation,
  Scroll,
  type LucideIcon,
} from 'lucide-react'
import { useSeo } from '../lib/seo'
import { asset, BOOKING_URL, DIRECTIONS_URL } from '../lib/site'
import { attractions, business, featuredAmenities } from '../data/business'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import RatingBadge from '../components/RatingBadge'
import { AmenityGrid } from '../components/AmenityGrid'
import MapPanel from '../components/MapPanel'
import CtaBand from '../components/CtaBand'

const ATTRACTION_ICONS: Record<string, LucideIcon> = {
  Landmark,
  Gamepad2,
  Mic,
  Scroll,
}

const stats = [
  { value: '30', suffix: '-story', label: 'Pyramid tower' },
  { value: '315,000', suffix: ' W', label: 'Apex light beam' },
  { value: '2', suffix: ' mi', label: 'From Harry Reid International Airport' },
  { value: '4.1', suffix: ' ★', label: 'From 106,314 Google reviews' },
]

export default function Home() {
  useSeo({
    title: 'Luxor Hotel & Casino — Egypt-Themed Resort on the Las Vegas Strip',
    description:
      'Luxor Hotel & Casino: a 4-star, Egypt-themed casino resort in a 30-story pyramid topped by a 315,000-watt light beam on the south end of the Las Vegas Strip — 2 miles from Harry Reid International Airport.',
    path: '/',
  })

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img
          src={asset('images/hero-pyramid.jpg')}
          alt="Original artwork: the Luxor pyramid at night with its light beam rising over the Las Vegas Strip"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/25 to-obsidian"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="beam left-1/2 -translate-x-1/2" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-10 sm:px-8">
          <Reveal>
            <p className="eyebrow">
              South end of the Las Vegas Strip · 4-star hotel
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="hero-title-shadow mt-5 font-display text-[clamp(2.75rem,9vw,6.75rem)] leading-[0.95] font-semibold tracking-[0.06em] text-sand uppercase">
              Luxor
              <span className="mt-3 block text-[clamp(0.95rem,2.4vw,1.9rem)] tracking-[0.42em] text-gold-soft">
                Hotel &amp; Casino
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="hero-title-shadow mt-7 max-w-2xl text-base leading-relaxed text-sand/90 sm:text-lg">
              A vibrant Egypt-themed casino resort housed in a {business.pyramidStories}-story
              pyramid, crowned by a {business.beamWatts}-watt light beam —{' '}
              {business.airportMiles} miles from Harry Reid International Airport.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gold px-8 py-4 text-sm font-semibold tracking-[0.18em] text-obsidian uppercase transition-all hover:bg-gold-soft"
              >
                Check availability
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only">(official site, opens in a new tab)</span>
              </a>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-sand/40 bg-obsidian/40 px-8 py-4 text-sm font-medium tracking-[0.18em] text-sand uppercase backdrop-blur transition-colors hover:border-gold hover:text-gold"
              >
                <Navigation aria-hidden="true" className="h-4 w-4" />
                Get directions
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-12 grid gap-5 border-t border-gold/25 pt-6 text-sm sm:grid-cols-3">
              <div>
                <RatingBadge />
              </div>
              <div className="flex items-start gap-2.5 text-sand/85">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {business.addressLine}
              </div>
              <div className="flex items-center gap-2.5 text-sand/85">
                <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
                Check-in {business.checkIn} · Check-out {business.checkOut}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="border-y border-sand/10 bg-ink" aria-label="Key facts">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 sm:px-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="text-center lg:text-left">
                <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">
                  {stat.value}
                  <span className="text-gold-soft">{stat.suffix}</span>
                </p>
                <p className="mt-2 text-xs leading-snug tracking-wide text-muted uppercase sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Intro ---------------- */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div
              className="absolute -top-4 -left-4 hidden h-full w-full border border-gold-deep/40 sm:block"
              aria-hidden="true"
            />
            <img
              src={asset('images/lobby.jpg')}
              alt="Original artwork: grand Egyptian-themed hotel lobby with towering carved columns"
              className="relative aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow eyebrow-dark">The resort</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              Ancient Egypt, reimagined on the Strip
            </h2>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <p className="mt-6 leading-relaxed text-ink/75">{business.description}</p>
            <ul className="mt-7 space-y-3 text-sm text-ink/75">
              <li className="flex gap-3">
                <span className="text-gold-deep" aria-hidden="true">
                  ◆
                </span>
                Casino resort on the south end of the Las Vegas Strip
              </li>
              <li className="flex gap-3">
                <span className="text-gold-deep" aria-hidden="true">
                  ◆
                </span>
                Smoke-free property with outdoor pool, spa and fitness center
              </li>
              <li className="flex gap-3">
                <span className="text-gold-deep" aria-hidden="true">
                  ◆
                </span>
                Kid-friendly, pet-friendly and accessible — free Wi-Fi and parking
              </li>
            </ul>
            <Link
              to="/resort"
              className="mt-8 inline-flex items-center gap-2 border-b border-gold-deep pb-1 text-sm font-semibold tracking-[0.16em] text-gold-deep uppercase transition-colors hover:text-ink"
            >
              Explore the resort
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Amenities preview ---------------- */}
      <section className="relative overflow-hidden bg-obsidian py-20 sm:py-24">
        <div className="lattice absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Hotel details"
              title="Everything listed, nothing invented"
              intro="Amenities shown on the business's Google Maps listing."
            />
            <Link
              to="/resort"
              className="inline-flex shrink-0 items-center gap-2 border border-sand/30 px-6 py-3.5 text-[0.78rem] font-medium tracking-[0.16em] text-sand uppercase transition-colors hover:border-gold hover:text-gold"
            >
              All 17 amenities
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12">
            <AmenityGrid items={featuredAmenities} />
          </div>
        </div>
      </section>

      {/* ---------------- Entertainment preview ---------------- */}
      <section className="border-t border-sand/10 bg-ink py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="On the directory"
            title="Exhibitions, play and live entertainment"
            intro="Venues explicitly shown on the listing's on-property directory."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {attractions.map((item, i) => {
              const Icon = ATTRACTION_ICONS[item.icon] ?? Landmark
              return (
                <Reveal key={item.name} delay={i * 0.07}>
                  <Link
                    to="/entertainment"
                    className="group flex h-full flex-col overflow-hidden border border-sand/10 bg-graphite/60 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {item.image ? (
                        <img
                          src={asset(item.image)}
                          alt={item.imageAlt ?? ''}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="lattice flex h-full w-full items-center justify-center bg-lapis/40"
                          aria-hidden="true"
                        >
                          <Icon className="h-14 w-14 text-gold-soft" />
                        </div>
                      )}
                      <span className="absolute top-3 left-3 bg-obsidian/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.14em] text-gold uppercase backdrop-blur">
                        {item.type}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg leading-snug text-sand">{item.name}</h3>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
                        {item.floor && <span>{item.floor}</span>}
                        {item.hoursShown && (
                          <span className="text-gold-soft">{item.hoursShown} · as shown</span>
                        )}
                      </div>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium tracking-[0.14em] text-gold uppercase">
                        Details
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Visit ---------------- */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-dark">Find us</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              3900 S Las Vegas Blvd
            </h2>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <p className="mt-6 leading-relaxed text-ink/75">
              {business.city}, {business.region} {business.postalCode} — on the south end of
              the Strip, {business.airportMiles} miles from Harry Reid International Airport.
            </p>
            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="border border-ink/15 bg-white/60 p-5">
                <dt className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  Check-in
                </dt>
                <dd className="mt-2 font-display text-2xl text-ink">{business.checkIn}</dd>
              </div>
              <div className="border border-ink/15 bg-white/60 p-5">
                <dt className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  Check-out
                </dt>
                <dd className="mt-2 font-display text-2xl text-ink">{business.checkOut}</dd>
              </div>
              <div className="border border-ink/15 bg-white/60 p-5 sm:col-span-2">
                <dt className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  Plus code
                </dt>
                <dd className="mt-2 text-ink">{business.plusCode}</dd>
              </div>
            </dl>
            <Link
              to="/visit"
              className="mt-8 inline-flex items-center gap-2 border-b border-gold-deep pb-1 text-sm font-semibold tracking-[0.16em] text-gold-deep uppercase transition-colors hover:text-ink"
            >
              Plan your visit
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
          <MapPanel />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
