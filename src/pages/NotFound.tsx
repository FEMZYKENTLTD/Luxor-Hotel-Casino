import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useSeo } from '../lib/seo'
import { LISTING_URL } from '../lib/site'

export default function NotFound() {
  useSeo({
    title: 'Page not found — Luxor Hotel & Casino',
    description: 'The page you requested could not be found.',
    path: '/404',
  })

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 pt-24 pb-16">
      <div className="lattice absolute inset-0" aria-hidden="true" />
      <div className="relative text-center">
        <p className="font-display text-7xl font-semibold text-gold sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl tracking-wide text-sand sm:text-3xl">
          This corridor leads nowhere
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you requested does not exist. Return to the resort or use one of the links
          below.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="flex items-center gap-2 bg-gold px-7 py-4 text-sm font-semibold tracking-[0.18em] text-obsidian uppercase transition-colors hover:bg-gold-soft"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
          <a
            href={LISTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-sand/30 px-7 py-4 text-sm font-medium tracking-[0.18em] text-sand uppercase transition-colors hover:border-gold hover:text-gold"
          >
            Google Maps listing
          </a>
        </div>
      </div>
    </section>
  )
}
