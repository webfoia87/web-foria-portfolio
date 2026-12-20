
import { useState, useEffect } from 'react'
import { Menu, X, Code2, ArrowUpRight } from 'lucide-react'

export const links = [
  'Home',
  'About',
  'Services',
  'Process',
  'Skills',
  'Projects',
  'FAQ',
  'Contact'
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Detect the currently visible section
  useEffect(() => {
    const sections = links
      .map(link => document.getElementById(link.toLowerCase()))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      entries => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1]
      }
    )

    sections.forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setOpen(false)

  const handleLinkClick = section => {
    setActiveSection(section)
    closeMenu()
  }

  const navLinkClass = section => {
    const isActive = activeSection === section.toLowerCase()

    return `group relative py-2 text-sm font-semibold transition-colors duration-300 ${
      isActive
        ? 'text-gold'
        : 'text-white/75 hover:text-gold'
    }`
  }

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
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-2 font-display text-2xl font-bold"
          aria-label="WEB FORIA - Go to home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 transition-all duration-300 group-hover:border-gold group-hover:bg-gold/20 group-hover:shadow-lg group-hover:shadow-gold/20">
            <Code2
              className="text-gold transition-transform duration-300 group-hover:rotate-12"
              size={25}
              aria-hidden="true"
            />
          </div>

          <span className="tracking-wide text-white">
            WEB <span className="text-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]">FORIA</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:gap-7 lg:flex">
          <ul className="flex items-center gap-5 xl:gap-7">
            {links.map(link => {
              const section = link.toLowerCase()
              const isActive = activeSection === section

              return (
                <li key={link}>
                  <a
                    href={`#${section}`}
                    onClick={() => handleLinkClick(section)}
                    aria-current={isActive ? 'location' : undefined}
                    className={navLinkClass(section)}
                  >
                    {link}

                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.7)] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Hire Me Button */}
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-black shadow-lg shadow-gold/10 transition duration-300 hover:-translate-y-0.5 hover:bg-gold2 hover:shadow-gold/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Hire Me
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile and Tablet Menu Button */}
        <button
          type="button"
          className="rounded-xl border border-gold/30 bg-gold/5 p-2.5 text-gold transition-all duration-300 hover:border-gold hover:bg-gold/15 hover:shadow-lg hover:shadow-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
          onClick={() => setOpen(current => !current)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open
            ? <X size={24} aria-hidden="true" />
            : <Menu size={24} aria-hidden="true" />
          }
        </button>
      </nav>

      {/* Mobile and Tablet Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-x-hidden overflow-y-auto overscroll-contain border-t border-gold/10 bg-ink/98 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          open
            ? 'max-h-[calc(100dvh-5rem)] border-gold/20 opacity-100'
            : 'pointer-events-none max-h-0 border-transparent opacity-0'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="mx-auto max-w-6xl px-5 py-2">
          {links.map((link, index) => {
            const section = link.toLowerCase()
            const isActive = activeSection === section

            return (
              <li key={link}>
                <a
                  href={`#${section}`}
                  onClick={() => handleLinkClick(section)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group flex items-center justify-between border-b border-white/5 py-4 text-sm font-semibold transition-all duration-300 hover:pl-3 hover:text-gold ${
                    isActive ? 'text-gold' : 'text-white/75'
                  }`}
                  style={{ transitionDelay: `${index * 35}ms` }}
                >
                  {link}

                  <span
                    aria-hidden="true"
                    className={`transition-opacity duration-300 ${
                      isActive
                        ? 'text-gold opacity-100'
                        : 'text-gold opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    →
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile and Tablet Hire Me Button */}
        <div className="mx-auto max-w-6xl px-5 pb-5 pt-3">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-black transition duration-300 hover:bg-gold2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Hire Me
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
