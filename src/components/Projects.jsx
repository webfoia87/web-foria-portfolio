
import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { Sparkles, ArrowDown } from 'lucide-react'

export default function Projects() {
  const [sel, setSel] = useState(null)

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-ink px-5 py-28"
    >
      {/* Background effects */}
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="reveal mb-16 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-sm font-semibold text-gold">
            <Sparkles size={15} />
            MY CREATIVE WORK
          </span>

          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Featured <span className="text-gold">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Explore my selected web development projects,
            where creativity meets modern technology.
            Each project reflects my focus on clean design
            and user-friendly experiences.
          </p>

          <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-gold" />
        </div>

        {/* Project Count */}
        <div className="reveal mb-8 flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <h3 className="text-lg font-bold text-white">
              Selected Work
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              A collection of my recent work
            </p>
          </div>

          <span className="rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-sm font-semibold text-gold">
            {String(projects.length).padStart(2, '0')} Projects
          </span>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="reveal grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map(p => (
              <ProjectCard
                key={p.id}
                p={p}
                onOpen={setSel}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-card p-12 text-center">
            <h3 className="text-xl font-bold text-white">
              Projects Coming Soon
            </h3>
            <p className="mt-3 text-slate-400">
              New projects are currently being developed.
            </p>
          </div>
        )}

        {/* Bottom Text */}
        <div className="reveal mt-16 text-center">
          <p className="text-sm text-slate-400">
            Interested in working together?
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-gold transition hover:gap-4"
          >
            Let's discuss your project
            <ArrowDown size={17} />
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
