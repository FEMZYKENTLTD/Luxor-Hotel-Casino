import Reveal from './Reveal'
import { asset } from '../lib/site'

type PageHeaderProps = {
  eyebrow: string
  title: string
  lede: string
  image: string
  imageAlt: string
}

/** Shared hero header for interior pages. */
export default function PageHeader({ eyebrow, title, lede, image, imageAlt }: PageHeaderProps) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden pt-28 sm:min-h-[62vh]">
      <img
        src={asset(image)}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/35"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="hero-title-shadow mt-4 font-display text-4xl leading-[1.05] tracking-wide text-sand sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <span className="gold-rule mt-6" aria-hidden="true" />
          <p className="hero-title-shadow mt-5 max-w-2xl text-base leading-relaxed text-sand/85 sm:text-lg">
            {lede}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
