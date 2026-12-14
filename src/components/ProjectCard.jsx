import { ExternalLink, Github } from 'lucide-react'
export default function ProjectCard({ p, onOpen }) {
  return (
    <article className="reveal flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-card transition hover:-translate-y-1 hover:border-gold/60">
      <div className="relative bg-navy p-4">
        <img src={p.desktop} alt={`${p.title} desktop screenshot placeholder`} loading="lazy" className="w-full rounded-lg" />
        <img src={p.mobile} alt={`${p.title} mobile screenshot placeholder`} loading="lazy" className="absolute -bottom-4 right-6 w-16 rounded-lg border border-gold/50 shadow-xl" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm text-slate-300">{p.short}</p>
        <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="rounded-full bg-gold/10 px-3 py-1 text-xs text-gold">{t}</li>)}</ul>
        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href={p.live} title="Placeholder link" className="inline-flex items-center gap-1 rounded-full bg-gold px-4 py-2 font-bold text-ink"><ExternalLink size={14} />Live Demo</a>
          <a href={p.github} title="Placeholder link" className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2"><Github size={14} />Source</a>
          <button onClick={() => onOpen(p)} className="rounded-full border border-gold/60 px-4 py-2 text-gold hover:bg-gold/10">View Details</button>
        </div>
      </div>
    </article>
  )
}
