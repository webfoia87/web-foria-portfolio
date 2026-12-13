import { Github, Linkedin, Mail } from 'lucide-react'
export const socials = [[Github,'GitHub','https://github.com/your-username'],[Linkedin,'LinkedIn','https://linkedin.com/in/your-profile'],[Mail,'Email','mailto:your@email.com']]
export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-ink to-navy px-5 pt-16">
      <div aria-hidden className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">Hi, I'm a <span className="text-gold">Web Developer.</span></h1>
          <p className="mt-6 max-w-lg text-lg text-slate-300">I build modern, responsive and user-friendly websites that help businesses grow online.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-full bg-gold px-6 py-3 font-bold text-ink transition hover:bg-gold2">View My Projects</a>
            <a href="#contact" className="rounded-full border border-gold/60 px-6 py-3 font-bold text-gold transition hover:bg-gold/10">Contact Me</a>
          </div>
          <div className="mt-8 flex gap-4">{socials.map(([I,n,h]) => <a key={n} href={h} aria-label={n} className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-gold hover:text-gold"><I size={20} /></a>)}</div>
        </div>
        <div aria-hidden className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
          <div className="absolute inset-0 rotate-6 rounded-3xl border border-gold/40" />
          <div className="absolute inset-4 -rotate-3 rounded-3xl border border-white/10 bg-card p-6 font-mono text-sm text-gold/90">
            <p>{'<WebDeveloper>'}</p><p className="pl-4 text-slate-300">build(<span className="text-gold2">"fast"</span>)</p><p className="pl-4 text-slate-300">design(<span className="text-gold2">"clean"</span>)</p><p className="pl-4 text-slate-300">ship(<span className="text-gold2">"online"</span>)</p><p>{'</WebDeveloper>'}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
