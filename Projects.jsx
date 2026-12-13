import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
export default function Projects() {
  const [sel, setSel] = useState(null)
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <h2 className="reveal font-display text-3xl font-bold sm:text-4xl">My Projects</h2>
      <p className="reveal mt-3 max-w-xl text-slate-300">Three websites I designed and built. Open a project to see its desktop and mobile layout.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-3">{projects.map(p => <ProjectCard key={p.id} p={p} onOpen={setSel} />)}</div>
      {sel && <ProjectModal p={sel} onClose={() => setSel(null)} />}
    </section>
  )
}
