import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { asset } from '../lib/site'
import Reveal from './Reveal'

type Slide = { src: string; alt: string; caption: string }

type GalleryCarouselProps = { slides: Slide[] }

/** Keyboard-operable crossfade gallery. */
export default function GalleryCarousel({ slides }: GalleryCarouselProps) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const count = slides.length

  const go = (next: number) => setIndex((next + count) % count)
  const current = slides[index]

  return (
    <Reveal>
      <div
        className="relative aspect-[16/9] overflow-hidden border border-gold/25 bg-ink"
        role="group"
        aria-roledescription="carousel"
        aria-label="Resort gallery"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: 'easeOut' }}
          >
            <img
              src={asset(current.src)}
              alt={current.alt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/95 via-obsidian/55 to-transparent p-5 sm:p-7">
          <p className="font-display text-base tracking-wide text-sand sm:text-lg">
            {current.caption}
          </p>
          <p className="mt-1 text-xs text-muted" aria-live="polite">
            Image {index + 1} of {count}
          </p>
        </div>

        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous image"
          className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-sand/30 bg-obsidian/70 text-sand backdrop-blur transition-colors hover:border-gold hover:bg-gold hover:text-obsidian sm:left-5"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next image"
          className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-sand/30 bg-obsidian/70 text-sand backdrop-blur transition-colors hover:border-gold hover:bg-gold hover:text-obsidian sm:right-5"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>

        <div className="absolute top-5 right-5 flex gap-2" role="group" aria-label="Choose image">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-current={i === index ? 'true' : undefined}
              aria-label={`Show image ${i + 1}: ${slide.caption}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-7 bg-gold' : 'w-2.5 bg-sand/40 hover:bg-sand/70'
              }`}
            />
          ))}
        </div>
      </div>
    </Reveal>
  )
}
