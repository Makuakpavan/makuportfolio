import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/site'
import { useReducedMotion } from '../hooks'
import { Shell } from './Shell'

const links = [
  { label: 'work', href: '#work' },
  { label: 'stack', href: '#stack' },
  { label: 'about', href: '#about' },
]

export function Masthead() {
  const calm = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 640px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="sticky top-0 z-60 border-b border-edge bg-void/72 backdrop-blur-[14px]">
      <Shell className="flex min-h-[60px] items-center justify-between gap-4 sm:gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-[11px] font-display text-base font-semibold tracking-[-0.01em]"
        >
          <span className="relative size-[9px] shrink-0 rounded-full bg-live" aria-hidden>
            {!calm && (
              <span className="absolute inset-0 animate-beacon rounded-full bg-live" />
            )}
          </span>
          {profile.name}
        </a>

        <nav
          className="flex items-center gap-[clamp(8px,2.4vw,32px)] font-mono text-[13px] text-muted"
          aria-label="Sections"
        >
          <div className="hidden items-center gap-[clamp(16px,2.4vw,32px)] sm:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-transparent py-[7px] transition-colors hover:border-beam hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-toggle sm:hidden"
            aria-label={menuOpen ? 'Close section menu' : 'Open section menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={menuOpen ? 'is-open' : ''} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
          <a
            href="#contact"
            className="rounded-[2px] border border-edgehi px-[14px] py-1.5 text-beamlite transition-all hover:border-beam hover:bg-beam/15 hover:shadow-[0_0_18px_rgb(59_107_255_/_0.28)]"
          >
            Hire me
          </a>
        </nav>
      </Shell>
      <div
        id="mobile-navigation"
        className={`mobile-navigation sm:hidden ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setMenuOpen(false)
            menuButtonRef.current?.focus()
          }
        }}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}
