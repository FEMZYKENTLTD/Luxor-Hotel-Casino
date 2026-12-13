import { ArrowUpRight } from 'lucide-react'
import { useSeo } from '../lib/seo'
import { asset, BOOKING_URL } from '../lib/site'
import { amenities, business, gallery, roomOptions } from '../data/business'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import GalleryCarousel from '../components/GalleryCarousel'
import { AmenityGrid } from '../components/AmenityGrid'
import CtaBand from '../components/CtaBand'

export default function Resort() {
  useSeo({
    title: 'The Resort — Luxor Hotel & Casino',
    description:
      'Explore the Egypt-themed Luxor resort: 30-story pyramid, outdoor pool, spa, fitness center, restaurant, bar, room service and all 17 amenities listed on the Google Maps listing.',
    path: '/resort',
  })

  return (
    <>
      <PageHeader
        eyebrow="The resort"
        title="A pyramid of possibilities"
        lede={`${business.pyramidStories}-story pyramid. ${business.beamWatts}-watt light beam. Egypt-themed casino resort on the south end of the Strip.`}
        image="images/lobby.jpg"
        imageAlt="Original artwork: grand Egyptian-themed hotel lobby with towering carved columns"
      />

      {/* Story */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-dark">Overview</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              The listing, in full
            </h2>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{business.description}</p>
            <p className="mt-4 leading-relaxed text-ink/70">
              Google classifies the property as a 4-star hotel and a casino hotel. The listing
              shows {business.photoCount} photos and a rating of {business.rating} from{' '}
              {business.reviewCount} reviews.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-4">
              {[
                ['Category', business.category],
                ['Check-in', business.checkIn],
                ['Check-out', business.checkOut],
                ['Address', business.addressLine],
              ].map(([label, value]) => (
                <li
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4"
                >
                  <span className="text-xs font-semibold tracking-[0.18em] text-gold-deep uppercase">
                    {label}
                  </span>
                  <span className="text-right text-ink">{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-obsidian py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Inside the property"
            intro="Original illustrative artwork evoking the verified character of the resort — not documentary photography."
          />
          <div className="mt-12">
            <GalleryCarousel slides={gallery} />
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Hotel details"
            title="All 17 listed amenities"
            intro="Exactly as published on the Google Maps listing."
            tone="light"
          />
          <div className="mt-12">
            <AmenityGrid items={amenities} tone="light" />
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
        <div className="lattice absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img
              src={asset('images/room.jpg')}
              alt="Original artwork: upscale guest room with a night view of the Las Vegas Strip"
              className="aspect-[16/10] w-full border border-gold/25 object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Rooms</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide text-sand sm:text-4xl">
              Room options on the listing
            </h2>
            <span className="gold-rule mt-6" aria-hidden="true" />
            <ul className="mt-7 flex flex-wrap gap-3">
              {roomOptions.map((option) => (
                <li
                  key={option}
                  className="border border-gold/40 px-5 py-3 font-display text-lg tracking-wide text-gold-soft"
                >
                  {option}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-muted">
              The listing's price panel compares third-party rates; this site does not
              reproduce them. Reservations and live rates are handled on the hotel's official
              website.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 bg-gold px-7 py-4 text-sm font-semibold tracking-[0.18em] text-obsidian uppercase transition-all hover:bg-gold-soft"
            >
              Book on official site
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
