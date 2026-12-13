import { ArrowUpRight, Phone } from 'lucide-react'
import Reveal from './Reveal'
import { BOOKING_URL, PHONE_DISPLAY, PHONE_HREF } from '../lib/site'

/** Closing call-to-action band — booking goes only to the verified official site. */
export default function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-gold/20 bg-obsidian">
      <div className="lattice absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <Reveal>
          <p className="eyebrow">Reserve your stay</p>
          <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide text-sand sm:text-4xl lg:text-5xl">
            Step inside the pyramid
          </h2>
          <span className="gold-rule gold-rule-center mt-6" aria-hidden="true" />
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Check-in from {''}
            <time className="text-sand">3:00 PM</time> · Check-out by{' '}
            <time className="text-sand">11:00 AM</time>. Reservations are handled directly by
            the hotel on its official website.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-gold px-8 py-4 text-sm font-semibold tracking-[0.18em] text-obsidian uppercase transition-all hover:bg-gold-soft sm:w-auto"
            >
              Check availability
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(official site, opens in a new tab)</span>
            </a>
            <a
              href={PHONE_HREF}
              className="flex w-full items-center justify-center gap-2 border border-sand/30 px-8 py-4 text-sm font-medium tracking-[0.18em] text-sand uppercase transition-colors hover:border-gold hover:text-gold sm:w-auto"
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
