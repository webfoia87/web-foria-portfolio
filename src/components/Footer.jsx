import { ArrowUp } from 'lucide-react'
import { links } from './Navbar'
import { socials } from './Hero'
export default function Footer() {
  return (
    <footer className="border-t border-gold/20 px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div><p className="font-display text-xl font-bold text-gold">Your Name<span className="text-white">.dev</span></p><p className="mt-1 text-sm text-slate-400">Modern, responsive websites for growing businesses.</p></div>
        <ul className="flex flex-wrap justify-center gap-5 text-sm">{links.map(l => <li key={l}><a className="hover:text-gold" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>
        <div className="flex gap-3">{socials.map(([I, n, h]) => <a key={n} href={h} aria-label={n} className="hover:text-gold"><I size={18} /></a>)}
          <a href="#home" aria-label="Back to top" className="rounded-full bg-gold p-2 text-ink"><ArrowUp size={18} /></a></div>
      </div>
      <p className="mt-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} Your Name. All rights reserved.</p>
    </footer>
  )
}
