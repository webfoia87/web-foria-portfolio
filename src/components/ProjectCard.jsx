
import { ExternalLink, Github, ArrowUpRight, Eye } from 'lucide-react'

export default function ProjectCard({ p, onOpen }) {
  const hasLive =
    p.live &&
    p.live !== '#' &&
    !p.live.includes('placeholder')

  const hasGithub =
    p.github &&
    p.github !== '#' &&
    !p.github.includes('placeholder')

  return (
    <article className="reveal group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-card transition-all duration-500 motion-safe:hover:-translate-y-2 hover:border-gold/60 hover:shadow-[0_20px_60px_rgba(212,175,55,0.12)]">

      {/* Project Screenshots */}
      <div className="relative overflow-hidden bg-[#101010] p-4 sm:p-5">

        {/* Browser Dots */}
        <div
          aria-hidden="true"
          className="mb-4 flex gap-1.5"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold" />
        </div>

        {/* Desktop Screenshot */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
          {p.desktop ? (
            <img
              src={p.desktop}
              alt={`${p.title} desktop website screenshot`}
              loading="lazy"
              decoding="async"
              width="1200"
              height="675"
              className="aspect-video w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          ) : (
            <div
              className="flex aspect-video items-center justify-center text-sm text-white/70"
              role="img"
              aria-label={`${p.title} project image unavailable`}
            >
              Project image unavailable
            </div>
          )}
        </div>

        {/* Mobile Screenshot */}
        {p.mobile && (
          <div
            aria-hidden="true"
            className="absolute bottom-5 right-5 w-[62px] overflow-hidden rounded-xl border-2 border-gold/70 bg-black shadow-[0_8px_30px_rgba(0,0,0,0.8)] transition-all duration-500 motion-safe:group-hover:-translate-y-2 sm:bottom-6 sm:right-6 sm:w-[76px]"
          >
            <img
              src={p.mobile}
              alt=""
              loading="lazy"
              decoding="async"
              width="400"
              height="800"
              className="w-full"
            />
          </div>
        )}

        {/* Desktop Hover Overlay */}
        <div className="absolute inset-0 hidden items-center justify-center bg-black/75 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100 md:flex">
          <button
            type="button"
            onClick={() => onOpen?.(p)}
            aria-label={`View details for ${p.title}`}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-black shadow-lg shadow-gold/20 transition hover:scale-105 hover:bg-gold2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
          >
            <Eye size={17} aria-hidden="true" />
            View Project
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Project Information */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Title */}
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-gold">
            {p.title}
          </h3>

          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="shrink-0 text-gold/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold"
          />
        </div>

        {/* Description */}
        <p className="mt-3 min-h-[84px] flex-1 text-sm leading-7 text-white/80">
          {p.short}
        </p>

        {/* Technologies */}
        {p.tech?.length > 0 && (
          <div className="mt-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-white/70">
              Technologies Used
            </p>

            <ul className="flex flex-wrap gap-2" aria-label={`Technologies used in ${p.title}`}>
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-gold/20 bg-gold/5 px-3 py-2 text-xs font-semibold text-gold transition-colors duration-300 hover:border-gold/50 hover:bg-gold/10"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">

          {hasLive && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${p.title} in a new tab`}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold2 hover:shadow-lg hover:shadow-gold/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Live Demo
            </a>
          )}

          {hasGithub && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${p.title} on GitHub in a new tab`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-semibold text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
            >
              <Github size={15} aria-hidden="true" />
              Source Code
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpen?.(p)}
            aria-label={`Read more about ${p.title}`}
            className="inline-flex items-center gap-1 rounded-full px-3 py-3 text-sm font-semibold text-gold transition-all duration-300 hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
          >
            Details
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>

        </div>
      </div>
    </article>
  )
}
