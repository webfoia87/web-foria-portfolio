import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/profile'
export const links = ['Home','About','Skills','Projects','Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/20 bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="font-display text-xl font-bold text-gold">{profile.brand}<span className="text-white">{profile.brandSuffix}</span></a>
        <ul className="hidden gap-8 md:flex">{links.map(l => <li key={l}><a className="text-sm text-slate-300 transition hover:text-gold" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      <ul className={`grid overflow-hidden bg-navy px-5 transition-all duration-300 md:hidden ${open ? 'max-h-80 py-3' : 'max-h-0'}`}>
        {links.map(l => <li key={l}><a onClick={() => setOpen(false)} className="block py-2.5 text-slate-200" href={`#${l.toLowerCase()}`}>{l}</a></li>)}
      </ul>
    </header>
  )
}
