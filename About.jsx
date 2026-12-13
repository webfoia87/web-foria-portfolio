import { Download } from 'lucide-react'
import { site, isReal } from '../data/site'
import Photo from './Photo'
const blocks = [
  ['What I enjoy', 'Creating clean interfaces, improving user experiences and turning creative ideas into functional websites.'],
  ['My approach', "I start with the client's goal, design a clean layout, and build with reusable, readable code that works on every screen size."],
  ['My learning goals', 'To keep learning, deliver reliable websites, and help businesses build a strong online presence.'],
]
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <div className="reveal grid items-center gap-12 md:grid-cols-[1fr_1.7fr]">
        <Photo className="mx-auto max-w-xs rounded-3xl border border-gold/30 bg-card md:max-w-none" />
        <div>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">About Me</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-300">I'm Jasim Ali, a Web Developer passionate about building modern, responsive and user-friendly websites.</p>
          <dl className="mt-6 space-y-5 border-l border-gold/30 pl-5">
            {blocks.map(([t, p]) => <div key={t}><dt className="font-bold text-gold">{t}</dt><dd className="mt-1 max-w-xl text-slate-300">{p}</dd></div>)}
          </dl>
          {isReal(site.cv) && <a href={site.cv} download className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 font-bold text-gold hover:bg-gold/10"><Download size={18} />Download CV</a>}
        </div>
      </div>
    </section>
  )
}
