import { ExternalLink, Github } from 'lucide-react'
import { isReal } from '../data/site'
export const Actions = ({ p, size = '' }) => (
  <>
    {isReal(p.live)
      ? <a href={p.live} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 font-bold text-ink hover:bg-gold2 ${size}`}><ExternalLink size={14} />Live Demo</a>
      : <span className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-slate-400 ${size}`}>Demo link coming soon</span>}
    {isReal(p.github) && <a href={p.github} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 hover:border-gold ${size}`}><Github size={14} />Source Code</a>}
  </>
)
export default function ProjectCard({ p, onOpen }) {
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-gold/60">
      <div className="relative bg-navy p-4 pb-8">
        <div className="aspect-[16/10] overflow-hidden rounded-lg border border-white/10">
          <img src={p.desktop} alt={`${p.title} desktop preview`} width="640" height="400" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </div>
        <img src={p.mobile} alt={`${p.title} mobile preview`} width="120" height="240" loading="lazy" className="absolute -bottom-5 right-6 w-16 rounded-lg border border-gold/50 shadow-xl" />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-7">
        <h3 className="font-display text-xl font-bold">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{p.short}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="rounded-full bg-gold/10 px-3 py-1 text-xs text-gold">{t}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          <Actions p={p} />
          <button onClick={() => onOpen(p)} className="rounded-full border border-gold/60 px-4 py-2 text-gold hover:bg-gold/10">View Details</button>
        </div>
      </div>
    </article>
  )
}
