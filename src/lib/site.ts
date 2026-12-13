/**
 * Single source of truth for every outbound destination the site may use.
 * All values are verified against the Google Maps listing (see
 * docs/VERIFIED-INFORMATION.md). Nothing else may be added here without a
 * corresponding verified fact.
 */

export const SITE_URL = 'https://femzykentltd.github.io/Luxor-Hotel-Casino'
export const BASE_PATH = '/Luxor-Hotel-Casino'

/** Official website — listing field "luxor.mgmresorts.com" */
export const BOOKING_URL = 'https://luxor.mgmresorts.com/en.html?ecid=GMB_LX_HO'

/** The supplied Google Maps listing */
export const LISTING_URL = 'https://maps.app.goo.gl/NQ3q3MYmxpPQab4e9'

/** Directions to the listing coordinates 36.09551, -115.1760672 */
export const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=36.09551,-115.1760672'

/** Embeddable map centred on the listing coordinates */
export const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=36.09551%2C-115.1760672&z=15&output=embed'

/** Plain map view of the listing coordinates */
export const MAP_PLACE_URL = 'https://www.google.com/maps?q=36.09551,-115.1760672'

/** Verified phone number from the listing */
export const PHONE_DISPLAY = '(877) 386-4658'
export const PHONE_HREF = 'tel:+18773864658'

/** Resolve a public/ asset against the configured Vite base path. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`

export type NavItem = { to: string; label: string }

export const NAV_ITEMS: NavItem[] = [
  { to: '/resort', label: 'The Resort' },
  { to: '/entertainment', label: 'Entertainment' },
  { to: '/visit', label: 'Visit' },
  { to: '/contact', label: 'Contact' },
]
