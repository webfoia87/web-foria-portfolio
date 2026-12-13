import { ArrowUp, Mail } from 'lucide-react'
import { links } from './Navbar'
import { socials } from './Hero'
import { site } from '../data/site'
export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink px-5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left"><p className="font-display text-xl font-bold text-gold">Jasim Ali<span className="text-white">.dev</span></p><p className="mt-1 text-sm text-slate-400">Clean design and functional code for the web.</p></div>
        <ul className="flex flex-wrap justify-center gap-5 text-sm">{links.map(l => <li key={l}><a className="hover:text-gold" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>
        <div className="flex items-center gap-3">
          <a href={`mailto:${site.email}`} aria-label="Email" className="hover:text-gold"><Mail size={18} /></a>
          {socials().map(([I, n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" aria-label={n} className="hover:text-gold"><I size={18} /></a>)}
          <a href="#home" aria-label="Back to top" className="rounded-full bg-gold p-2 text-ink transition hover:bg-gold2"><ArrowUp size={18} /></a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} Jasim Ali. All rights reserved.</p>
    </footer>
  )
}
