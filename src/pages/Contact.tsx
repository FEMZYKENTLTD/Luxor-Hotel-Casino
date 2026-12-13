import { ArrowUpRight, ExternalLink, Globe, MapPin, Phone, Star } from 'lucide-react'
import { useSeo } from '../lib/seo'
import {
  BOOKING_URL,
  DIRECTIONS_URL,
  LISTING_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../lib/site'
import { business } from '../data/business'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'

export default function Contact() {
  useSeo({
    title: 'Contact — Luxor Hotel & Casino',
    description:
      'Verified contact channels for Luxor Hotel & Casino: phone (877) 386-4658, official website luxor.mgmresorts.com, Google Maps listing and directions to 3900 S Las Vegas Blvd, Las Vegas, NV 89119.',
    path: '/contact',
  })

  const channels = [
    {
      icon: Phone,
      title: 'Call the hotel',
      value: PHONE_DISPLAY,
      detail: 'Phone number published on the listing.',
      href: PHONE_HREF,
      external: false,
      cta: 'Call now',
    },
    {
      icon: Globe,
      title: 'Official website',
      value: 'luxor.mgmresorts.com',
      detail: 'Bookings and availability are handled on the official site.',
      href: BOOKING_URL,
      external: true,
      cta: 'Visit site',
    },
    {
      icon: MapPin,
      title: 'Get directions',
      value: business.addressLine,
      detail: 'Route to the listing coordinates.',
      href: DIRECTIONS_URL,
      external: true,
      cta: 'Directions',
    },
    {
      icon: Star,
      title: 'Google Maps listing',
      value: `${business.rating} · ${business.reviewCount} reviews`,
      detail: 'The source of every fact on this site.',
      href: LISTING_URL,
      external: true,
      cta: 'Open listing',
    },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to the resort"
        lede="Every contact channel below is published on the business's Google Maps listing — nothing on this page is invented."
        image="images/dining.jpg"
        imageAlt="Original artwork: sophisticated resort restaurant set for the evening"
      />

      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal className="max-w-3xl">
            <p className="eyebrow eyebrow-dark">Verified channels</p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              Choose how to reach us
            </h2>
            <span className="gold-rule mt-6" aria-hidden="true" />
          </Reveal>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel, i) => {
              const Icon = channel.icon
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center border border-gold-deep/40 bg-white/70 text-gold-deep">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-ink">{channel.title}</h3>
                  <p className="mt-2 font-medium break-words text-ink/85">{channel.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{channel.detail}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">
                    {channel.cta}
                    {channel.external ? (
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    ) : null}
                  </span>
                </>
              )

              return (
                <li key={channel.title} className="h-full">
                  <Reveal delay={i * 0.06} className="h-full">
                    {channel.external ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-full flex-col border border-ink/12 bg-white/75 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70"
                      >
                        {inner}
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <a
                        href={channel.href}
                        className="flex h-full flex-col border border-ink/12 bg-white/75 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70"
                      >
                        {inner}
                      </a>
                    )}
                  </Reveal>
                </li>
              )
            })}
          </ul>

          <Reveal>
            <div className="mt-14 border-l-2 border-gold bg-white/70 p-6 sm:p-8">
              <h2 className="font-display text-xl text-ink sm:text-2xl">
                What this listing does not publish
              </h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-ink/70">
                The Google Maps listing provides no email address and no WhatsApp number, so
                this site offers none — calling the published number, visiting the official
                website or using directions are the only verified ways to reach the business.
                Hotel operating hours are also not published; only check-in (
                {business.checkIn}) and check-out ({business.checkOut}) times are shown.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <p className="mt-8 flex items-center gap-2 text-sm text-ink/60">
              <ExternalLink aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <a
                href={LISTING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-gold-deep underline-offset-4 hover:text-ink"
              >
                View the original Google Maps listing
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
