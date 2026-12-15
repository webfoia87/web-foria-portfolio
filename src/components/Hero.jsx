import FloatingBubbles from './FloatingBubbles'
import { Github, Mail, ArrowDown, Sparkles, Code2 } from 'lucide-react'

export const socials = [
  [Github, 'GitHub', 'https://github.com/webfoia87'],
  [Mail, 'Email', 'mailto:webvyra87@gmail.com']
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-ink via-navy to-ink px-5 pb-16 pt-28"
    >
      {/* Floating bubbles animation */}
      <FloatingBubbles />

      {/* Background glow */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/10 blur-[120px] animate-pulse" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)',
          backgroundSize: '55px 55px'
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

        {/* Left content */}
        <div className="reveal">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold shadow-[0_0_25px_rgba(212,175,55,0.10)]">
            <Sparkles size={16} />
            WELCOME TO WEB FORIA
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm
            <span className="block bg-gradient-to-r from-gold via-yellow-100 to-gold bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(212,175,55,0.25)]">
              Jasim Ali.
            </span>
            <span className="block text-white">Web Developer.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
            I create modern, responsive and professional websites
            that help businesses build their digital presence.
            Turning creative ideas into digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-yellow-200 px-7 py-3.5 font-bold text-ink shadow-[0_0_25px_rgba(212,175,55,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(212,175,55,0.45)]"
            >
              View My Projects
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-1" />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gold/50 bg-white/5 px-7 py-3.5 font-bold text-gold backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-9 flex items-center gap-4">
            {socials.map(([Icon, name, link]) => (
              <a
                key={name}
                href={link}
                aria-label={name}
                target={name === 'GitHub' ? '_blank' : undefined}
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-gold hover:text-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        {/* Right code card */}
        <div className="reveal relative mx-auto w-full max-w-md">

          <div aria-hidden className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-gold/20 via-transparent to-blue-500/20 blur-2xl" />

          <div className="relative rotate-1 overflow-hidden rounded-3xl border border-gold/25 bg-[#101827]/90 shadow-[0_0_50px_rgba(212,175,55,0.12)] backdrop-blur-xl transition duration-500 hover:rotate-0 hover:border-gold/50">

            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <span className="font-mono text-xs text-slate-400">webforia.jsx</span>
              <Code2 size={17} className="text-gold" />
            </div>

            <div className="space-y-5 p-7 font-mono text-sm sm:p-9 sm:text-base">
              <p className="text-purple-400">// Building digital experiences</p>

              <p className="text-gold">const developer = {'{'}</p>

              <div className="space-y-4 pl-5">
                <p className="text-slate-300">
                  name: <span className="text-green-400">'Jasim Ali'</span>,
                </p>
                <p className="text-slate-300">
                  brand: <span className="text-green-400">'WEB FORIA'</span>,
                </p>
                <p className="text-slate-300">
                  skills: <span className="text-green-400">['React', 'JavaScript', 'CSS']</span>,
                </p>
                <p className="text-slate-300">
                  passion: <span className="text-green-400">'Web Development'</span>
                </p>
              </div>

              <p className="text-gold">{'}'}</p>

              <div className="mt-7 rounded-xl border border-gold/20 bg-gold/5 p-4">
                <p className="flex items-center gap-2 text-green-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  Ready to build something amazing!
                </p>
              </div>
            </div>

            <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" />
          </div>
        </div>

      </div>
    </section>
  )
}
