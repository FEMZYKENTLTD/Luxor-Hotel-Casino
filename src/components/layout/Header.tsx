import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Menu, Navigation, X } from 'lucide-react'
import { Brand } from '../Brand'
import { BOOKING_URL, DIRECTIONS_URL, NAV_ITEMS } from '../../lib/site'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()

  // Close the mobile menu whenever navigation happens (adjust-during-render
  // pattern recommended by React docs — avoids an effect round-trip).
  const [lastPath, setLastPath] = useState(location.pathname)
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock background scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Escape closes the menu.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid
            ? 'border-b border-gold/20 bg-obsidian/95 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-obsidian/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `relative py-2 text-[0.82rem] font-medium tracking-[0.18em] uppercase transition-colors ${
                        isActive ? 'text-gold' : 'text-sand/85 hover:text-sand'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${
                            isActive ? 'w-full' : 'w-0'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-sand/30 px-4 py-2.5 text-[0.78rem] font-medium tracking-[0.16em] text-sand uppercase transition-colors hover:border-gold hover:text-gold"
            >
              <Navigation aria-hidden="true" className="h-4 w-4" />
              Directions
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gold px-5 py-2.5 text-[0.78rem] font-semibold tracking-[0.16em] text-obsidian uppercase transition-all hover:bg-gold-soft"
            >
              Book now
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-sand/30 text-sand transition-colors hover:border-gold hover:text-gold lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Menu aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-obsidian/98 px-6 pt-20 pb-10 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={reduce ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.06 * i }}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block border-b border-sand/10 py-4 font-display text-3xl tracking-wide transition-colors ${
                          isActive ? 'text-gold' : 'text-sand hover:text-gold'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-10 flex flex-col gap-3"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.3 }}
            >
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gold px-6 py-4 text-sm font-semibold tracking-[0.18em] text-obsidian uppercase"
              >
                Book on official site
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-sand/30 px-6 py-4 text-sm font-medium tracking-[0.18em] text-sand uppercase"
              >
                <Navigation aria-hidden="true" className="h-4 w-4" />
                Get directions
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
