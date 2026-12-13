import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
export const links = ['Home','About','Skills','Projects','Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(window.scrollY > 10); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${solid ? 'border-gold/25 bg-ink/90 backdrop-blur' : 'border-transparent bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="font-display text-xl font-bold text-gold">Jasim Ali<span className="text-white">.dev</span></a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.slice(0, 4).map(l => <li key={l}><a className="text-sm text-slate-300 transition hover:text-gold" href={`#${l.toLowerCase()}`}>{l}</a></li>)}
          <li><a href="#contact" className="rounded-full bg-gold px-5 py-2 text-sm font-bold text-ink transition hover:bg-gold2">Contact</a></li>
        </ul>
        <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      <ul className={`grid overflow-hidden bg-navy px-5 transition-all duration-300 md:hidden ${open ? 'max-h-80 py-3' : 'max-h-0'}`}>
        {links.map(l => <li key={l}><a onClick={() => setOpen(false)} className="block py-2.5 text-slate-200" href={`#${l.toLowerCase()}`}>{l}</a></li>)}
      </ul>
    </header>
  )
}
