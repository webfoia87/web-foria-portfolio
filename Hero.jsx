import { Github, Linkedin, Mail } from 'lucide-react'
import { site, isReal } from '../data/site'
import Photo from './Photo'
export const socials = () => [[Github, 'GitHub', site.github], [Linkedin, 'LinkedIn', site.linkedin]].filter(s => isReal(s[2]))
const d = n => ({ style: { animationDelay: `${n * 110}ms` } })
export default function Hero() {
  return (
    <section id="home" className="hero-grid relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-ink to-navy px-5 pb-16 pt-24">
      <div aria-hidden className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="rise text-sm font-bold tracking-[.3em] text-gold" {...d(0)}>HELLO, I'M</p>
          <h1 className="rise mt-3 font-display text-5xl font-bold leading-[1.05] sm:text-7xl" {...d(1)}>Jasim Ali</h1>
          <p className="rise mt-3 font-display text-2xl text-gold2 sm:text-3xl" {...d(2)}>Web Developer</p>
          <p className="rise mt-6 max-w-lg text-lg leading-relaxed text-slate-300" {...d(3)}>I build modern, responsive and user-friendly websites with clean design and functional code.</p>
          <div className="rise mt-8 flex flex-wrap gap-4" {...d(4)}>
            <a href="#projects" className="rounded-full bg-gold px-7 py-3 font-bold text-ink shadow-lg shadow-gold/20 transition hover:bg-gold2">View My Projects</a>
            <a href="#contact" className="rounded-full border border-gold/60 px-7 py-3 font-bold text-gold transition hover:bg-gold/10">Contact Me</a>
          </div>
          <div className="rise mt-8 flex flex-wrap items-center gap-5" {...d(5)}>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-slate-300 transition hover:text-gold"><Mail size={18} className="text-gold" />{site.email}</a>
            {socials().map(([I, n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" aria-label={n} className="rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-gold hover:text-gold"><I size={18} /></a>)}
          </div>
        </div>
        <div className="rise relative mx-auto w-72 sm:w-96" {...d(3)}>
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border border-gold/40" />
          <Photo eager className="relative rounded-3xl border border-gold/30 bg-card shadow-2xl shadow-black/50" />
        </div>
      </div>
    </section>
  )
}
