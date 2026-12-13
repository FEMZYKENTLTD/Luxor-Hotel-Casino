import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { DIRECTIONS_URL, MAP_EMBED_URL, MAP_PLACE_URL } from '../lib/site'
import Reveal from './Reveal'

/** Interactive Google Maps embed centred on the verified listing coordinates. */
export default function MapPanel() {
  return (
    <Reveal className="h-full">
      <div className="flex h-full flex-col border border-gold/25 bg-ink">
        <iframe
          title="Map showing Luxor Hotel & Casino at 3900 S Las Vegas Blvd, Las Vegas, NV 89119"
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[320px] w-full sm:h-[380px]"
        />
        <div className="flex flex-col gap-3 border-t border-gold/20 p-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={MAP_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-sand transition-colors hover:text-gold"
          >
            <MapPin aria-hidden="true" className="h-4 w-4 text-gold" />
            Open in Google Maps
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 opacity-60" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-[0.78rem] font-semibold tracking-[0.16em] text-obsidian uppercase transition-colors hover:bg-gold-soft"
          >
            <Navigation aria-hidden="true" className="h-4 w-4" />
            Get directions
          </a>
        </div>
      </div>
    </Reveal>
  )
}
