
import { useEffect } from 'react'
import {
  X,
  ExternalLink,
  Github,
  Sparkles,
  Code2,
  ArrowUpRight
} from 'lucide-react'

export default function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        onClick={(e) => e.stopPropagation()}
        className="pop relative my-5 w-full max-w-5xl overflow-hidden rounded-3xl border border-gold/30 bg-[#111111] shadow-[0_20px_100px_rgba(212,175,55,0.12)] sm:my-8"
      >

        {/* Top Gold Line */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-7">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-3 py-1.5 text-xs font-semibold text-gold">
              <Sparkles size={13} />
              PROJECT DETAILS
            </div>

            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {p.title}
            </h3>
          </div>

          <button
            autoFocus
            onClick={onClose}
            aria-label="Close"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:rotate-90 hover:border-gold/50 hover:text-gold"
          >
            <X size={21} />
          </button>
        </div>

        <div className="p-5 sm:p-7">

          {/* Screenshots */}
          <div className="grid items-start gap-5 md:grid-cols-[3fr_1fr]">

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black p-2">
              <div className="mb-2 flex gap-1.5 px-2 py-1">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="h-2 w-2 rounded-full bg-green-400" />
              </div>

              <img
                src={p.desktop}
                alt={`${p.title} desktop preview`}
                className="w-full rounded-lg"
              />

              <p className="mt-2 text-center text-[10px] uppercase tracking-widest text-white/30">
                Desktop Preview
              </p>
            </div>

            {p.mobile && (
              <div className="mx-auto w-full max-w-[190px] overflow-hidden rounded-2xl border border-gold/30 bg-black p-2 shadow-xl shadow-gold/5">
                <img
                  src={p.mobile}
                  alt={`${p.title} mobile preview`}
                  className="w-full rounded-xl"
                />

                <p className="mt-2 text-center text-[10px] uppercase tracking-widest text-white/30">
                  Mobile Preview
                </p>
              </div>
            )}

          </div>

          {/* Description */}
          <div className="mt-7">
            <h4 className="mb-3 flex items-center gap-2 font-bold text-gold">
              <Sparkles size={17} />
              About This Project
            </h4>

            <p className="text-sm leading-8 text-white/60">
              {p.short}
            </p>
          </div>

          {/* Features */}
          {p.features?.length > 0 && (
            <div className="mt-7">
              <h4 className="mb-4 flex items-center gap-2 font-bold text-gold">
                <Code2 size={17} />
                Key Features
              </h4>

              <ul className="grid gap-3 sm:grid-cols-2">
                {p.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-white/70"
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div className="mt-7">
            <h4 className="mb-4 font-bold text-gold">
              Technologies Used
            </h4>

            <div className="flex flex-wrap gap-2">
              {p.tech.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-gold/20 bg-gold/5 px-4 py-2 text-xs font-semibold text-gold transition hover:border-gold/60 hover:bg-gold/10"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">

            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-gold2"
            >
              <ExternalLink size={16} />
              Live Demo
              <ArrowUpRight size={15} />
            </a>

            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 transition hover:-translate-y-1 hover:border-gold hover:text-gold"
            >
              <Github size={16} />
              Source Code
            </a>

          </div>
        </div>
      </div>
    </div>
  )
}
