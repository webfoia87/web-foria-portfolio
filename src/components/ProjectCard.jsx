
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ p, onOpen }) {
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-2xl hover:shadow-gold/10">

      {/* Project Preview */}
      <div className="relative overflow-hidden bg-navy p-4">
        <div className="absolute left-6 top-6 z-10 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>

        <img
          src={p.desktop}
          alt={`${p.title} website preview`}
          loading="lazy"
          className="w-full rounded-xl border border-white/10 transition duration-700 group-hover:scale-[1.03]"
        />

        {p.mobile && (
          <img
            src={p.mobile}
            alt={`${p.title} mobile preview`}
            loading="lazy"
            className="absolute bottom-5 right-6 w-16 rounded-lg border-2 border-gold/50 shadow-2xl transition duration-500 group-hover:-translate-y-2 sm:w-20"
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-ink/70 opacity-0 transition duration-300 group-hover:opacity-100">
          <button
            onClick={() => onOpen(p)}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-bold text-ink transition hover:bg-gold2"
          >
            View Details <ArrowUpRight size={17} />
          </button>
        </div>
      </div>

      {/* Project Information */}
      <div className="flex flex-1 flex-col p-6">

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-white transition group-hover:text-gold">
            {p.title}
          </h3>
          <ArrowUpRight
            size={20}
            className="shrink-0 text-gold/60 transition group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>

        <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">
          {p.short}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map(t => (
            <span
              key={t}
              className="rounded-full border border-gold/20 bg-gold/5 px-3 py-1.5 text-xs font-medium text-gold"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">

          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-gold2"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>

          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-gold hover:text-gold"
          >
            <Github size={15} />
            Source
          </a>

          <button
            onClick={() => onOpen(p)}
            className="rounded-full px-3 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/10"
          >
            Details
          </button>

        </div>
      </div>
    </article>
  )
}
