
import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { Sparkles, ArrowDown, Code2 } from 'lucide-react'

export default function Projects() {
  const [sel, setSel] = useState(null)

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-ink px-5 py-28"
    >
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-gold/5 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-gold/5 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="reveal mb-16 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-5 py-2 text-xs font-bold tracking-[0.2em] text-gold">
            <Sparkles size={15} aria-hidden="true" />
            MY CREATIVE WORK
          </span>

          <h2
            id="projects-heading"
            className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl"
          >
            Featured{' '}
            <span className="text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.25)]">
              Projects
            </span>
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-1 w-20 rounded-full bg-gold"
          />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Explore my selected web development projects,
            where creativity meets modern technology.
            Each project reflects my focus on clean design
            and user-friendly experiences.
          </p>

        </div>

        {/* Project Count */}
        <div className="reveal mb-9 flex flex-wrap items-center justify-between gap-4 border-b border-gold/20 pb-6">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10">
              <Code2
                size={23}
                className="text-gold"
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">
                Selected Work
              </h3>

              <p className="mt-1 text-sm text-white/70">
                A collection of my web development work
              </p>
            </div>

          </div>

          <span
            role="status"
            className="rounded-full border border-gold/30 bg-gold/5 px-5 py-2 text-sm font-bold text-gold shadow-lg shadow-gold/5"
          >
            {String(projects.length).padStart(2, '0')} Projects
          </span>

        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (

          <div className="reveal grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((p) => (
              <ProjectCard
                key={p.id}
                p={p}
                onOpen={setSel}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-3xl border border-gold/20 bg-card p-12 text-center shadow-xl shadow-black/20">

            <Code2
              size={42}
              className="mx-auto text-gold"
              aria-hidden="true"
            />

            <h3 className="mt-5 text-xl font-bold text-white">
              Projects Coming Soon
            </h3>

            <p className="mt-3 text-white/70">
              New projects are currently being developed.
            </p>

          </div>

        )}

        {/* Bottom Contact CTA */}
        <div className="reveal mt-20 text-center">

          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-px max-w-xs bg-gradient-to-r from-transparent via-gold/40 to-transparent"
          />

          <p className="text-sm text-white/70">
            Interested in working together?
          </p>

          <a
            href="#contact"
            className="group mt-5 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/5 px-7 py-3.5 font-semibold text-gold transition duration-300 hover:border-gold hover:bg-gold hover:text-black hover:shadow-xl hover:shadow-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Let's discuss your project

            <ArrowDown
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:translate-y-1"
            />
          </a>

        </div>

      </div>

      {/* Project Modal */}
      {sel && (
        <ProjectModal
          p={sel}
          onClose={() => setSel(null)}
        />
      )}

    </section>
  )
}
