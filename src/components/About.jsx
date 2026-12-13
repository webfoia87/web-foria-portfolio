import { Compass, Target, CheckCircle2, FileText, Download, Clock } from 'lucide-react'
import { profile } from '../data/profile'

function CvCard() {
  const { file, downloadName, format, updated } = profile.cv
  return (
    <div id="cv" className="reveal relative mt-16 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-card to-navy p-8 sm:p-10">
      <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-ink text-gold"><FileText size={30} /></span>
        <div className="flex-1">
          <h3 className="font-display text-2xl font-bold">Curriculum Vitae</h3>
          <p className="mt-2 text-slate-300">A full overview of my skills, education and experience in one document.</p>
          <p className="mt-2 text-xs uppercase tracking-widest text-slate-500">{format}{updated && ` · Updated ${updated}`}</p>
        </div>
        {file ? (
          <a href={file} download={downloadName} className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-gold2">
            <Download size={18} className="transition group-hover:translate-y-0.5" /> Download CV
          </a>
        ) : (
          <span aria-disabled="true" title="Add your CV file in src/data/profile.js" className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-gold/40 px-7 py-3 font-bold text-gold/70">
            <Clock size={18} /> CV coming soon
          </span>
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="reveal">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-gold">About Me</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Turning ideas into <span className="text-gold">clean, working websites.</span>
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-300">
            {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[[Compass, 'My approach', profile.approach], [Target, 'My goals', profile.goals]].filter(([, , t]) => t).map(([I, title, text]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-card/60 p-6 transition hover:border-gold/40">
                <I className="text-gold" size={24} />
                <h3 className="mt-4 font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <ul className="reveal flex flex-col justify-center gap-4" style={{ transitionDelay: '120ms' }}>
          {profile.highlights.map(h => (
            <li key={h.title} className="flex gap-4 rounded-2xl border border-white/10 bg-navy p-5 transition hover:translate-x-1 hover:border-gold/40">
              <CheckCircle2 className="mt-0.5 shrink-0 text-gold" size={22} />
              <div><p className="font-bold text-white">{h.title}</p><p className="mt-1 text-sm text-slate-400">{h.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <CvCard />
    </section>
  )
}
