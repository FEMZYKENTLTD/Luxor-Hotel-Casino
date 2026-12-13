import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  intro?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
}: SectionHeadingProps) {
  const center = align === 'center'
  const titleColor = tone === 'dark' ? 'text-sand' : 'text-ink'
  const introColor = tone === 'dark' ? 'text-muted' : 'text-ink/70'
  const eyebrowClass = tone === 'dark' ? 'eyebrow' : 'eyebrow eyebrow-dark'

  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-3xl leading-tight tracking-wide sm:text-4xl lg:text-[2.75rem] ${titleColor}`}
      >
        {title}
      </h2>
      <span
        className={`gold-rule mt-6 ${center ? 'gold-rule-center' : ''}`}
        aria-hidden="true"
      />
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${introColor}`}>{intro}</p>
      )}
    </Reveal>
  )
}
