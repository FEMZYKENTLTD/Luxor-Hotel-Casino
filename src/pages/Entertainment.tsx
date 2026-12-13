import { ArrowUpRight, Clock, Gamepad2, Landmark, Mic, Scroll, type LucideIcon } from 'lucide-react'
import { useSeo } from '../lib/seo'
import { asset, LISTING_URL } from '../lib/site'
import { attractions, directoryCounts } from '../data/business'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { DirectoryGrid } from '../components/AmenityGrid'
import CtaBand from '../components/CtaBand'

const ICONS: Record<string, LucideIcon> = { Landmark, Gamepad2, Mic, Scroll }

export default function Entertainment() {
  useSeo({
    title: 'Attractions & Entertainment — Luxor Hotel & Casino',
    description:
      'On-property directory from the Google Maps listing: Titanic: The Artifact Exhibition, Play Playground, Blue Man Group Las Vegas, Discovering King Tut’s Tomb — plus Food & Drink (19), Shopping (6) and more.',
    path: '/entertainment',
  })

  return (
    <>
      <PageHeader
        eyebrow="Entertainment"
        title="More than a stay"
        lede="The listing's on-property directory spans food & drink, shopping, recreations, services and exhibitions across the resort."
        image="images/stage.jpg"
        imageAlt="Original artwork: theatrical stage with blue and white light beams cutting through haze"
      />

      {/* Directory counts */}
      <section className="bg-obsidian py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Directory"
            title="What's inside the resort"
            intro="Category counts exactly as displayed in the listing's Directory section."
          />
          <div className="mt-12">
            <DirectoryGrid items={directoryCounts} />
          </div>
        </div>
      </section>

      {/* Featured venues */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <SectionHeading
            eyebrow="Featured on the listing"
            title="Exhibitions, play and the stage"
            tone="light"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {attractions.map((item, i) => {
              const Icon = ICONS[item.icon] ?? Landmark
              return (
                <Reveal key={item.name} delay={i * 0.07}>
                  <article className="group flex h-full flex-col overflow-hidden border border-ink/12 bg-white/75 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60">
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
                          className="lattice flex h-full w-full items-center justify-center bg-lapis"
                          aria-hidden="true"
                        >
                          <Icon className="h-16 w-16 text-gold-soft" />
                        </div>
                      )}
                      <span className="absolute top-3 left-3 bg-obsidian/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.14em] text-gold uppercase">
                        {item.type}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg leading-snug text-ink">{item.name}</h3>
                      <div className="mt-3 space-y-1.5 text-xs text-ink/60">
                        {item.floor && <p>{item.floor}</p>}
                        {item.hoursShown && (
                          <p className="flex items-center gap-1.5 font-medium text-gold-deep">
                            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                            {item.hoursShown}
                          </p>
                        )}
                      </div>
                      <a
                        href={LISTING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold tracking-[0.14em] text-gold-deep uppercase hover:text-ink"
                      >
                        See on listing
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal>
            <p className="mt-10 border-l-2 border-gold pl-5 text-sm leading-relaxed text-ink/65">
              Opening times above are reproduced exactly as shown on the Google Maps listing on
              13 December 2026 and may change — check the listing or call{' '}
              <a href="tel:+18773864658" className="font-medium text-gold-deep underline">
                (877) 386-4658
              </a>{' '}
              before you travel. The directory counts shown above cover 49 listed entries across
              seven categories, plus three further categories.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
