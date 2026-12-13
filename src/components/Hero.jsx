import { Github, Linkedin, Mail, MapPin, ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'
import ProfilePhoto from './ProfilePhoto'

const { github, linkedin, email } = profile.links
export const socials = [
  [Github, 'GitHub', github],
  [Linkedin, 'LinkedIn', linkedin],
  [Mail, 'Email', email && `mailto:${email}`],
].filter(([, , href]) => href)

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-ink to-navy px-5 pb-20 pt-28 md:pt-16">
      <div aria-hidden className="float-slow absolute -right-24 top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div aria-hidden className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 md:grid-cols-[1.15fr_1fr] md:gap-10">
        <div className="order-2 text-center md:order-1 md:text-left">
          {profile.availability && (
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-wide text-gold2">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-gold" /></span>
              {profile.availability}
            </p>
          )}
          <p className="fade-up mt-6 text-sm font-bold uppercase tracking-[0.3em] text-slate-400" style={{ '--d': '80ms' }}>Hello, I'm</p>
          <h1 className="fade-up mt-3 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ '--d': '160ms' }}>
            {profile.name}
          </h1>
          <p className="fade-up mt-4 font-display text-2xl text-gold sm:text-3xl" style={{ '--d': '240ms' }}>
            {profile.role}
            {profile.location && <span className="ml-3 inline-flex items-center gap-1 align-middle font-sans text-sm text-slate-400"><MapPin size={14} />{profile.location}</span>}
          </p>
          <span aria-hidden className="fade-up mx-auto mt-6 block h-px w-20 bg-gradient-to-r from-gold to-transparent md:mx-0" style={{ '--d': '300ms' }} />
          <p className="fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300 md:mx-0" style={{ '--d': '360ms' }}>{profile.tagline}</p>

          <div className="fade-up mt-9 flex flex-wrap justify-center gap-4 md:justify-start" style={{ '--d': '440ms' }}>
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-ink shadow-lg shadow-gold/10 transition hover:-translate-y-0.5 hover:bg-gold2">
              View My Projects <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="rounded-full border border-gold/60 px-6 py-3 font-bold text-gold transition hover:-translate-y-0.5 hover:bg-gold/10">Contact Me</a>
          </div>

          {socials.length > 0 && (
            <div className="fade-up mt-9 flex justify-center gap-3 md:justify-start" style={{ '--d': '520ms' }}>
              {socials.map(([I, n, h]) => (
                <a key={n} href={h} aria-label={n} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"><I size={20} /></a>
              ))}
            </div>
          )}
        </div>

        <div className="fade-in group order-1 md:order-2" style={{ '--d': '200ms' }}>
          <ProfilePhoto />
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="flex h-10 w-6 justify-center rounded-full border border-gold/40 pt-2"><span className="scroll-dot h-2 w-1 rounded-full bg-gold" /></span>
      </a>
    </section>
  )
}
