import { useState } from 'react'
import {
  ArrowUpRight,
  Bus,
  Check,
  Copy,
  MapPin,
  Plane,
  Star,
  Clock,
} from 'lucide-react'
import { useSeo } from '../lib/seo'
import { DIRECTIONS_URL, PHONE_DISPLAY, PHONE_HREF } from '../lib/site'
import { business, nearbyPlaces } from '../data/business'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import MapPanel from '../components/MapPanel'
import CtaBand from '../components/CtaBand'

export default function Visit() {
  useSeo({
    title: 'Visit — Luxor Hotel & Casino, 3900 S Las Vegas Blvd',
    description:
      'Address, plus code, check-in and check-out times, map and directions for Luxor Hotel & Casino, 3900 S Las Vegas Blvd, Las Vegas, NV 89119 — 2 miles from Harry Reid International Airport.',
    path: '/visit',
  })

  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(business.addressLine)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Visit"
        title="Find the pyramid"
        lede={`${business.addressLine} — on the south end of the Las Vegas Strip, ${business.airportMiles} miles from Harry Reid International Airport.`}
        image="images/pool.jpg"
        imageAlt="Original artwork: outdoor resort pool at dusk below the pyramid"
      />

      {/* Address & facts */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-dark">Address</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              3900 S Las Vegas Blvd
            </h2>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <address className="mt-6 text-lg not-italic leading-relaxed text-ink/75">
              {business.streetAddress}
              <br />
              {business.city}, {business.region} {business.postalCode}
              <br />
              <span className="text-sm text-ink/55">Plus code: {business.plusCode}</span>
            </address>

            <button
              type="button"
              onClick={copyAddress}
              className="mt-6 inline-flex items-center gap-2 border border-ink/25 px-5 py-3 text-[0.78rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:border-gold-deep hover:text-gold-deep"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-4 w-4" />
                  Address copied
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-4 w-4" />
                  Copy address
                </>
              )}
            </button>

            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="border border-ink/15 bg-white/60 p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                  Check-in
                </dt>
                <dd className="mt-2 font-display text-2xl text-ink">{business.checkIn}</dd>
              </div>
              <div className="border border-ink/15 bg-white/60 p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                  Check-out
                </dt>
                <dd className="mt-2 font-display text-2xl text-ink">{business.checkOut}</dd>
              </div>
              <div className="border border-ink/15 bg-white/60 p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  <Plane aria-hidden="true" className="h-3.5 w-3.5" />
                  Airport
                </dt>
                <dd className="mt-2 text-sm leading-snug text-ink">
                  {business.airportMiles} miles from Harry Reid International Airport
                </dd>
              </div>
              <div className="border border-ink/15 bg-white/60 p-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                  <Bus aria-hidden="true" className="h-3.5 w-3.5" />
                  Getting there
                </dt>
                <dd className="mt-2 text-sm leading-snug text-ink">
                  Parking and airport shuttle are listed amenities
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-ink/15 bg-white/70 p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <Star aria-hidden="true" className="h-5 w-5 fill-gold text-gold" />
                <span className="font-display text-2xl text-ink">{business.rating}</span>
                <span className="text-sm text-ink/60">
                  from {business.reviewCount} Google reviews
                </span>
              </div>
              <p className="mt-5 leading-relaxed text-ink/75">{business.description}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 bg-gold px-6 py-4 text-[0.78rem] font-semibold tracking-[0.16em] text-obsidian uppercase transition-colors hover:bg-gold-soft"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  Directions
                </a>
                <a
                  href={PHONE_HREF}
                  className="flex flex-1 items-center justify-center gap-2 border border-ink/25 px-6 py-4 text-[0.78rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:border-gold-deep hover:text-gold-deep"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="mt-6 border border-ink/15 bg-white/70 p-6 sm:p-8">
              <h3 className="font-display text-xl text-ink">Nearby, as listed</h3>
              <ul className="mt-4 divide-y divide-ink/10">
                {nearbyPlaces.map((place) => (
                  <li
                    key={place.name}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                  >
                    <span className="text-ink">{place.name}</span>
                    <span className="text-sm text-ink/60">
                      {place.detail} · {place.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="bg-obsidian py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Map"
            title="South end of the Strip"
            intro="Interactive map centred on the listing's coordinates (36.09551, −115.1760672)."
          />
          <div className="mt-12">
            <MapPanel />
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-gold" />
            Coordinates {business.latitude}, {business.longitude} · Plus code {business.plusCode}
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
