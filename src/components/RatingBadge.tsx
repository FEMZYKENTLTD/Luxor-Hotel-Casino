import { ExternalLink, Star } from 'lucide-react'
import { business } from '../data/business'
import { LISTING_URL } from '../lib/site'

/** Verified aggregate rating from the Google Maps listing. */
export default function RatingBadge({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const textColor = tone === 'dark' ? 'text-sand' : 'text-ink'
  const mutedColor = tone === 'dark' ? 'text-muted' : 'text-ink/60'

  return (
    <a
      href={LISTING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2.5 ${textColor}`}
      aria-label={`Rated ${business.rating} out of 5 from ${business.reviewCount} Google reviews — opens the listing in a new tab`}
    >
      <span className="flex items-center gap-1.5">
        <Star aria-hidden="true" className="h-4 w-4 fill-gold text-gold" />
        <span className="font-semibold">{business.rating}</span>
      </span>
      <span className={`text-sm ${mutedColor}`}>
        {business.reviewCount} Google reviews
      </span>
      <ExternalLink
        aria-hidden="true"
        className={`h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100 ${mutedColor}`}
      />
    </a>
  )
}
