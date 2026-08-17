import { useEffect, useState } from 'react'
import { scrollToId } from '../lib/scroll'
import { Button } from './ui/Button'

const links = [
  { id: 'stays', label: 'Stays' },
  { id: 'about', label: 'About' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const overHero = !scrolled && !menuOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setMenuOpen(false)
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        overHero
          ? 'bg-transparent'
          : menuOpen
            ? 'bg-shell'
            : 'border-b border-line/70 bg-shell/85 backdrop-blur-md supports-[backdrop-filter]:bg-shell/70'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 sm:h-[76px] sm:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`text-[0.8125rem] font-medium tracking-[0.3em] transition-colors duration-500 ${
            overHero ? 'text-white' : 'text-ink'
          }`}
        >
          HAVEN STAYS
        </button>

        <nav className="hidden items-center gap-9 sm:flex">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`relative text-sm transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full ${
                overHero ? 'text-white/90 hover:text-white' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {link.label}
            </button>
          ))}
          <Button size="sm" variant={overHero ? 'outlineLight' : 'primary'} onClick={() => go('book')}>
            Book Now
          </Button>
        </nav>

        <button
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className={`flex h-10 w-10 items-center justify-center sm:hidden ${
            overHero ? 'text-white' : 'text-ink'
          }`}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${
                menuOpen ? 'top-1.5 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${
                menuOpen ? 'top-1.5 -rotate-45' : 'top-3'
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-line/70 bg-shell transition-[max-height,opacity] duration-500 ease-out sm:hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col px-5 pt-2 pb-7">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className="border-b border-line/70 py-4 text-left font-serif text-xl text-ink"
            >
              {link.label}
            </button>
          ))}
          <Button className="mt-6 w-full" onClick={() => go('book')}>
            Book Now
          </Button>
        </nav>
      </div>
    </header>
  )
}
