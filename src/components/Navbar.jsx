
import { useState } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

export const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-ink/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5"
        aria-label="Main"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2 font-display text-2xl font-bold"
        >
          <Code2 className="text-gold transition-transform group-hover:rotate-12" size={27} />
          <span className="text-white">
            WEB <span className="text-gold">FORIA</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <li key={link}>
              <a
                className="relative text-sm font-medium text-slate-300 transition duration-300 hover:text-gold"
                href={`#${link.toLowerCase()}`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="rounded-lg border border-gold/30 p-2 text-gold transition hover:bg-gold/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <ul
        className={`overflow-hidden border-t border-gold/10 bg-navy px-5 transition-all duration-300 md:hidden ${
          open ? 'max-h-80 py-4' : 'max-h-0 py-0'
        }`}
      >
        {links.map(link => (
          <li key={link}>
            <a
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-slate-200 transition hover:pl-2 hover:text-gold"
              href={`#${link.toLowerCase()}`}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
