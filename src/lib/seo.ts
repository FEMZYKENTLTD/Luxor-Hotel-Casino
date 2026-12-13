import { useEffect } from 'react'
import { SITE_URL } from './site'

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(url: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = url
}

type SeoInput = {
  title: string
  description: string
  /** Site-relative path, e.g. "/" or "/resort" */
  path: string
}

/** Applies per-route document title, meta description, canonical and OG tags. */
export function useSeo({ title, description, path }: SeoInput): void {
  useEffect(() => {
    const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
    document.title = title
    setMeta('name', 'description', description)
    setCanonical(url)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
  }, [title, description, path])
}
