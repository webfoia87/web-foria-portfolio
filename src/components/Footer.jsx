
import { ArrowUp, Code2, Sparkles } from 'lucide-react'
import { links } from './Navbar'
import { socials } from './Hero'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/20 bg-[#080808] px-5 py-12">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/5 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        <div className="grid gap-10 md:grid-cols-3 md:items-center">

          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="#home" className="inline-flex items-center gap-2">
              <span className="rounded-xl bg-gold p-2 text-black">
                <Code2 size={22} />
              </span>

              <span className="font-display text-2xl font-bold tracking-wide text-gold">
                WEB <span className="text-white">FORIA</span>
              </span>
            </a>

            <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-white/50 md:mx-0">
              Building modern, responsive and professional websites for growing businesses.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-gold/80">
              <Sparkles size={14} />
              Creative Web Experiences
            </div>
          </div>

          {/* Navigation */}
          <div className="text-center">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-white/50 transition-colors duration-300 hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-white">
              Connect With Me
            </h3>

            <div className="flex justify-center gap-3 md:justify-end">
              {socials.map(([Icon, name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="rounded-xl border border-white/10 bg-white/5 p-3 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                >
                  <Icon size={19} />
                </a>
              ))}

              <a
                href="#home"
                aria-label="Back to top"
                className="rounded-xl bg-gold p-3 text-black transition-all duration-300 hover:-translate-y-1 hover:bg-gold2 hover:shadow-lg hover:shadow-gold/20"
              >
                <ArrowUp size={19} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} WEB FORIA. All rights reserved.
            </p>

            <p className="text-xs text-white/40">
              Designed with <span className="text-gold">Creativity</span> & Code.
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}
