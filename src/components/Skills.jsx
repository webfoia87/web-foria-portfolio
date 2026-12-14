import { Code2, Palette, Smartphone, GitBranch, Github, Layers, Atom, Wind, LayoutGrid, PenTool } from 'lucide-react'
const skills = [[Code2,'HTML5'],[Palette,'CSS3'],[Code2,'JavaScript'],[Atom,'React.js'],[Wind,'Tailwind CSS'],[LayoutGrid,'Bootstrap'],[Smartphone,'Responsive Web Design'],[GitBranch,'Git'],[Github,'GitHub'],[PenTool,'UI/UX Design']]
export default function Skills() {
  return (
    <section id="skills" className="bg-navy px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="reveal font-display text-3xl font-bold sm:text-4xl">My Skills</h2>
        <ul className="reveal mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {skills.map(([I, n]) => (
            <li key={n} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-card p-6 text-center transition hover:-translate-y-1 hover:border-gold/60">
              <I className="text-gold" size={28} /><span className="text-sm font-medium">{n}</span>
            </li>))}
        </ul>
      </div>
    </section>
  )
}
