import { Code2, Palette, Smartphone, GitBranch, Github, Atom, Wind, LayoutGrid, PenTool, Braces } from 'lucide-react'
const skills = [
  [Code2, 'HTML5', 'Semantic, accessible page structure'], [Palette, 'CSS3', 'Layouts, spacing and visual polish'],
  [Braces, 'JavaScript', 'Interactive, dynamic behavior'], [Atom, 'React.js', 'Reusable component-based interfaces'],
  [Wind, 'Tailwind CSS', 'Fast, consistent styling'], [LayoutGrid, 'Bootstrap', 'Quick responsive layouts'],
  [Smartphone, 'Responsive Web Design', 'Works on phones, tablets and desktops'], [GitBranch, 'Git', 'Version control for every project'],
  [Github, 'GitHub', 'Hosting and sharing code'], [PenTool, 'UI/UX Design', 'Clear, user-friendly interfaces'],
]
export default function Skills() {
  return (
    <section id="skills" className="bg-navy px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="reveal font-display text-3xl font-bold sm:text-4xl">My Skills</h2>
        <p className="reveal mt-3 max-w-xl text-slate-300">The tools I use to design, build and ship websites.</p>
        <ul className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {skills.map(([I, n, t]) => (
            <li key={n} className="group rounded-2xl border border-white/10 bg-card p-5 transition hover:-translate-y-1 hover:border-gold/60">
              <span className="inline-flex rounded-xl bg-gold/10 p-2.5 text-gold transition group-hover:bg-gold group-hover:text-ink"><I size={22} /></span>
              <h3 className="mt-4 font-bold">{n}</h3><p className="mt-1 text-sm text-slate-400">{t}</p>
            </li>))}
        </ul>
      </div>
    </section>
  )
}
