import {
  Accessibility,
  Baby,
  Briefcase,
  Bus,
  Car,
  CigaretteOff,
  Coffee,
  ConciergeBell,
  Droplets,
  Dumbbell,
  Martini,
  PawPrint,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Ticket,
  Utensils,
  Waves,
  Wifi,
  LayoutGrid,
  Plus,
  type LucideIcon,
} from 'lucide-react'
import type { Amenity, DirectoryCount } from '../data/business'
import Reveal from './Reveal'

const ICONS: Record<string, LucideIcon> = {
  Accessibility,
  Baby,
  Briefcase,
  Bus,
  Car,
  CigaretteOff,
  Coffee,
  ConciergeBell,
  Droplets,
  Dumbbell,
  LayoutGrid,
  Martini,
  PawPrint,
  Plus,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Ticket,
  Utensils,
  Waves,
  Wifi,
}

function iconFor(name: string): LucideIcon {
  return ICONS[name] ?? Sparkles
}

type AmenityGridProps = { items: Amenity[]; tone?: 'dark' | 'light' }

/** Grid of verified amenities with lucide icons. */
export function AmenityGrid({ items, tone = 'dark' }: AmenityGridProps) {
  const card =
    tone === 'dark'
      ? 'border-sand/10 bg-graphite/60 text-sand hover:border-gold/50'
      : 'border-ink/10 bg-white/70 text-ink hover:border-gold/60'
  const iconColor = tone === 'dark' ? 'text-gold' : 'text-gold-deep'

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item, i) => {
        const Icon = iconFor(item.icon)
        return (
          <li key={item.label} className="h-full">
            <Reveal delay={Math.min(i * 0.04, 0.32)} className="h-full">
              <div
                className={`flex h-full items-center gap-3 border px-4 py-4 transition-all duration-300 hover:-translate-y-1 ${card}`}
              >
                <Icon aria-hidden="true" className={`h-5 w-5 shrink-0 ${iconColor}`} />
                <span className="text-sm font-medium tracking-wide">{item.label}</span>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}

type DirectoryGridProps = { items: DirectoryCount[] }

/** Directory category counts exactly as shown on the listing. */
export function DirectoryGrid({ items }: DirectoryGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {items.map((item, i) => {
        const Icon = iconFor(item.icon)
        return (
          <li key={item.label} className="h-full">
            <Reveal delay={Math.min(i * 0.05, 0.3)} className="h-full">
              <div className="flex h-full flex-col justify-between border border-sand/10 bg-graphite/60 px-5 py-5 transition-colors hover:border-gold/40">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" className="h-5 w-5 text-gold" />
                  <span className="font-display text-2xl text-gold">{item.count}</span>
                </div>
                <span className="mt-4 text-sm tracking-wide text-sand/85">{item.label}</span>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}
