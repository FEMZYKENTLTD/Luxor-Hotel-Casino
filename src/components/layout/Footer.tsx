import { Link } from 'react-router-dom'
import { ExternalLink, MapPin, Phone, Star } from 'lucide-react'
import { Brand } from '../Brand'
import { business } from '../../data/business'
import {
  BOOKING_URL,
  DIRECTIONS_URL,
  LISTING_URL,
  NAV_ITEMS,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../../lib/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/20 bg-ink">
      <div className="lattice">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Brand compact />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {business.pyramidStories}-story pyramid resort with a {business.beamWatts}-watt
              light beam, on the south end of the Las Vegas Strip.
            </p>
            <a
              href={LISTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-gold link-underline"
            >
              <Star aria-hidden="true" className="h-4 w-4 fill-current" />
              {business.rating} · {business.reviewCount} reviews
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sand/85 transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sand/85 transition-colors hover:text-gold"
                >
                  Book on official site
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow">Visit</h2>
            <address className="mt-5 space-y-3 text-sm not-italic text-sand/85">
              <p className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {business.streetAddress}
                  <br />
                  {business.city}, {business.region} {business.postalCode}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={PHONE_HREF} className="link-underline hover:text-gold">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex gap-3">
                <ExternalLink aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline hover:text-gold"
                >
                  luxor.mgmresorts.com
                </a>
              </p>
              <p>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-gold"
                >
                  Get directions
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="eyebrow">Source</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Business information on this site is taken exclusively from the business's
              Google Maps listing, accessed 13 December 2026.
            </p>
            <a
              href={LISTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-gold link-underline"
            >
              View the original listing
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="border-t border-sand/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-muted sm:px-8 md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {business.name}. All product and venue names remain the property of
              their respective owners.
            </p>
            <p className="max-w-xl md:text-right">
              Proposed digital solution by <strong className="text-sand">KERIFEM DIGITAL
              VENTURES</strong> — not an approved client commission. Imagery is original
              illustrative artwork, not property photography.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
