
import { useEffect, useRef } from 'react'
import {
  X,
  ExternalLink,
  Github,
  Sparkles,
  Code2,
  ArrowUpRight
} from 'lucide-react'

export default function ProjectModal({ p, onClose }) {
  const dialogRef = useRef(null)

  const hasLive =
    p.live &&
    p.live !== '#' &&
    !p.live.includes('placeholder')

  const hasGithub =
    p.github &&
    p.github !== '#' &&
    !p.github.includes('placeholder')

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const dialog = dialogRef.current
    const closeButton = dialog?.querySelector('[data-modal-close]')

    closeButton?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }

      if (e.key === 'Tab' && dialog) {
        const focusable = dialog.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (!first || !last) {
          e.preventDefault()
          dialog.focus()
          return
        }

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus()
      }
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="pop relative my-5 w-full max-w-5xl overflow-hidden rounded-3xl border border-gold/30 bg-[#111111] shadow-[0_20px_100px_rgba(212,175,55,0.12)] focus:outline-none sm:my-8"
      >

        {/* Top Gold Line */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent"
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-7">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-3 py-1.5 text-xs font-semibold text-gold">
              <Sparkles size={13} aria-hidden="true" />
              PROJECT DETAILS
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {p.title}
            </h3>
          </div>

          <button
            type="button"
            data-modal-close
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:rotate-90 hover:border-gold/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
          >
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7">

          {/* Screenshots */}
          <div className="grid items-start gap-5 md:grid-cols-[3fr_1fr]">

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black p-2">
              <div
                aria-hidden="true"
                className="mb-2 flex gap-1.5 px-2 py-1"
              >
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="h-2 w-2 rounded-full bg-green-400" />
              </div>

              {p.desktop ? (
                <img
                  src={p.desktop}
                  alt={`${p.title} desktop website screenshot`}
                  width="1200"
                  height="675"
                  decoding="async"
                  className="w-full rounded-lg"
                />
              ) : (
                <div className="flex aspect-video items-center justify-center text-sm text-white/70">
                  Project image unavailable
                </div>
              )}

              <p
                aria-hidden="true"
                className="mt-2 text-center text-xs uppercase tracking-widest text-white/50"
              >
                Desktop Preview
              </p>
            </div>

            {p.mobile && (
              <div className="mx-auto w-full max-w-[190px] overflow-hidden rounded-2xl border border-gold/30 bg-black p-2 shadow-xl shadow-gold/5">
                <img
                  src={p.mobile}
                  alt={`${p.title} mobile website screenshot`}
                  width="400"
                  height="800"
                  decoding="async"
                  className="w-full rounded-xl"
                />

                <p
                  aria-hidden="true"
                  className="mt-2 text-center text-xs uppercase tracking-widest text-white/50"
                >
                  Mobile Preview
                </p>
              </div>
            )}

          </div>

          {/* Description */}
          <div className="mt-7">
            <h4 className="mb-3 flex items-center gap-2 font-bold text-gold">
              <Sparkles size={17} aria-hidden="true" />
              About This Project
            </h4>

            <p
              id="project-modal-description"
              className="text-sm leading-8 text-white/80"
            >
              {p.short}
            </p>
          </div>

          {/* Features */}
          {p.features?.length > 0 && (
            <div className="mt-7">
              <h4 className="mb-4 flex items-center gap-2 font-bold text-gold">
                <Code2 size={17} aria-hidden="true" />
                Key Features
              </h4>

              <ul className="grid gap-3 sm:grid-cols-2">
                {p.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm text-white/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          {p.tech?.length > 0 && (
            <div className="mt-7">
              <h4 className="mb-4 font-bold text-gold">
                Technologies Used
              </h4>

              <ul className="flex flex-wrap gap-2">
                {p.tech.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-gold/20 bg-gold/5 px-4 py-2 text-xs font-semibold text-gold transition hover:border-gold/60 hover:bg-gold/10"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Buttons */}
          {(hasLive || hasGithub) && (
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">

              {hasLive && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.title} live demo in a new tab`}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-gold2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Live Demo
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}

              {hasGithub && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${p.title} source code on GitHub in a new tab`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 transition hover:-translate-y-1 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
                >
                  <Github size={16} aria-hidden="true" />
                  Source Code
                </a>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  )
}
