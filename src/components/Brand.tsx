import { Link } from 'react-router-dom'
import { business } from '../data/business'

export function PyramidMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <path
        d="M32 14 L52 48 H12 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M32 24 L43 42 H21 Z" fill="currentColor" opacity="0.85" />
      <path d="M32 5 L32 14" stroke="#F5E7B8" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 6 L37 6" stroke="#F5E7B8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  )
}

type BrandProps = { compact?: boolean; className?: string }

/** Logo lockup — mark + wordmark, links home. */
export function Brand({ compact = false, className = '' }: BrandProps) {
  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label={`${business.name} — home`}
    >
      <span className="text-gold transition-transform duration-300 group-hover:-translate-y-0.5">
        <PyramidMark className={compact ? 'h-8 w-8' : 'h-10 w-10'} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-[0.22em] text-sand uppercase sm:text-xl">
          Luxor
        </span>
        <span className="mt-1 text-[0.58rem] font-medium tracking-[0.42em] text-gold uppercase">
          Hotel &amp; Casino
        </span>
      </span>
    </Link>
  )
}
