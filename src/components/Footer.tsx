import { scrollToId } from '../lib/scroll'

const links = [
  { id: 'stays', label: 'Stays' },
  { id: 'about', label: 'About' },
  { id: 'book', label: 'Book Now' },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-shell">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[0.8125rem] font-medium tracking-[0.3em] text-ink">HAVEN STAYS</p>
            <p className="mt-4 font-serif text-lg text-ink-soft">
              Stay beautifully. Book directly.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToId(link.id)}
                className="text-sm text-ink-soft transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm text-ink-soft">
            <a
              href="mailto:stay@havenstays.example"
              className="transition-colors duration-300 hover:text-ink"
            >
              stay@havenstays.example
            </a>
            <a href="tel:+15550142" className="transition-colors duration-300 hover:text-ink">
              +1 (555) 0142
            </a>
          </div>
        </div>

        <p className="mt-12 border-t border-line pt-8 text-xs text-muted">
          © {new Date().getFullYear()} Haven Stays. Concept website for demonstration purposes.
        </p>
      </div>
    </footer>
  )
}
