
import { ArrowUp, Code2, Sparkles } from 'lucide-react'
import { links } from './Navbar'
import { socials } from './Hero'

export default function Footer() {
  return (
    <footer
      aria-label="Website footer"
      className="relative overflow-hidden border-t border-gold/20 bg-[#080808] px-5 py-12"
    >

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/5 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl">

        <div className="grid gap-10 md:grid-cols-3 md:items-center">

          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              aria-label="WEB FORIA - Back to home"
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <span
                aria-hidden="true"
                className="rounded-xl bg-gold p-2 text-black"
              >
                <Code2 size={22} />
              </span>

              <span className="font-display text-2xl font-bold tracking-wide text-white">
                WEB <span className="text-gold">FORIA</span>
              </span>
            </a>

            <h3 className="mt-4 text-lg font-bold text-white">
              Jasim Ali
            </h3>

            <p className="mt-1 text-sm font-medium text-gold">
              Web Developer
            </p>

            <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-white/70 md:mx-0">
              Building modern, responsive and professional websites for growing businesses.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold">
              <Sparkles size={15} aria-hidden="true" />
              Creative Web Experiences
            </div>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Footer navigation"
            className="text-center"
          >
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3">
              {links.map(link => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm font-medium text-white/70 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Connect With Me
            </h3>

            <div
              role="group"
              aria-label="Social media and navigation links"
              className="flex justify-center gap-3 md:justify-end"
            >
              {socials.map(([Icon, name, href]) => (
                <a
                  key={name}
                  href={href}
                  target={name === 'GitHub' ? '_blank' : undefined}
                  rel={name === 'GitHub' ? 'noopener noreferrer' : undefined}
                  aria-label={
                    name === 'GitHub'
                      ? 'Visit WEB FORIA on GitHub (opens in a new tab)'
                      : `Contact WEB FORIA by ${name}`
                  }
                  className="rounded-xl border border-white/15 bg-white/5 p-3 text-white/80 transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-gold/50 hover:bg-gold/10 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}

              <a
                href="#home"
                aria-label="Back to top"
                className="rounded-xl bg-gold p-3 text-black transition-all duration-300 motion-safe:hover:-translate-y-1 hover:bg-gold2 hover:shadow-lg hover:shadow-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <ArrowUp size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
            <p className="text-sm text-white/60">
              © {new Date().getFullYear()} WEB FORIA. All rights reserved.
            </p>

            <p className="text-sm text-white/60">
              Designed with{' '}
              <span className="font-semibold text-gold">
                Creativity
              </span>{' '}
              & Code.
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}
