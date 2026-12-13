import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Actions } from './ProjectCard'
export default function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={p.title} onClick={e => e.stopPropagation()} className="pop my-8 w-full max-w-4xl rounded-2xl border border-gold/30 bg-navy p-6">
        <div className="flex items-start justify-between"><h3 className="font-display text-2xl font-bold text-gold">{p.title}</h3>
          <button autoFocus onClick={onClose} aria-label="Close"><X /></button></div>
        <div className="mt-5 grid gap-4 md:grid-cols-[3fr_1fr]">
          <img src={p.desktop} alt={`${p.title} desktop preview`} className="aspect-[16/10] w-full rounded-lg border border-white/10 object-cover" />
          <img src={p.mobile} alt={`${p.title} mobile preview`} className="mx-auto w-40 rounded-lg md:w-full" />
        </div>
        <p className="mt-5 text-slate-300">{p.short}</p>
        <h4 className="mt-5 font-bold text-gold">Features</h4>
        <ul className="mt-2 grid gap-1 text-sm text-slate-300 sm:grid-cols-2">{p.features.map(f => <li key={f}>• {f}</li>)}</ul>
        <h4 className="mt-5 font-bold text-gold">Technologies</h4>
        <ul className="mt-2 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="rounded-full bg-gold/10 px-3 py-1 text-xs text-gold">{t}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-3 text-sm"><Actions p={p} /></div>
      </div>
    </div>
  )
}
