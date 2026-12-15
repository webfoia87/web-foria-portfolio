
import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

export const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-gold/30 bg-ink/95 shadow-lg shadow-black/20 backdrop-blur-2xl'
          : 'border-white/10 bg-ink/70 backdrop-blur-xl'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5"
        aria-label="Main Navigation"
      >
        {/* Premium Brand Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-2 font-display text-2xl font-bold"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 transition-all duration-300 group-hover:border-gold group-hover:bg-gold/20 group-hover:shadow-lg group-hover:shadow-gold/20">
            <Code2
              className="text-gold transition-transform duration-300 group-hover:rotate-12"
              size={25}
            />
          </div>

          <span className="tracking-wide text-white">
            WEB <span className="text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">FORIA</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="group relative py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-gold"
              >
                {link}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.7)] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="rounded-xl border border-gold/30 bg-gold/5 p-2.5 text-gold transition-all duration-300 hover:border-gold hover:bg-gold/15 hover:shadow-lg hover:shadow-gold/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-gold/10 bg-ink/98 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          open
            ? 'max-h-96 border-gold/20 opacity-100'
            : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <ul className="mx-auto max-w-6xl px-5 py-2">
          {links.map((link, index) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-white/5 py-4 text-sm font-medium text-slate-300 transition-all duration-300 hover:pl-3 hover:text-gold"
                style={{ transitionDelay: `${index * 35}ms` }}
              >
                {link}
                <span className="text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

