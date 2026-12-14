
import { Github, Linkedin, Mail } from 'lucide-react'

export const socials = [
  [Github, 'GitHub', 'https://github.com/webfoia87'],
  [Mail, 'Email', 'mailto:webvyra87@gmail.com']
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-ink to-navy px-5 pt-16"
    >
      <div
        aria-hidden
        className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 font-semibold tracking-widest text-gold">
            WELCOME TO WEB FORIA
          </p>

          <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">
            Hi, I'm <span className="text-gold">Jasim Ali.</span>
            <br />
            Web Developer.
          </h1>

          <p className="mt-6 max-w-lg text-lg text-slate-300">
            I create modern, responsive and professional websites
            that help businesses build their digital presence.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gold px-6 py-3 font-bold text-ink transition hover:bg-gold2"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gold/60 px-6 py-3 font-bold text-gold transition hover:bg-gold/10"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex gap-4">
            {socials.map(([Icon, name, link]) => (
              <a
                key={name}
                href={link}
                aria-label={name}
                target={name === 'GitHub' ? '_blank' : undefined}
                rel="noreferrer"
                className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-gold hover:text-gold"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div
          aria-hidden
          className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96"
        >
          <div className="absolute inset-0 rotate-6 rounded-3xl border border-gold/40" />

          <div className="absolute inset-4 -rotate-3 rounded-3xl border border-white/10 bg-card p-6 font-mono text-sm text-gold/90">
            <p>{'<WebForia>'}</p>
            <p className="pl-4 text-slate-300">build("fast")</p>
            <p className="pl-4 text-slate-300">design("modern")</p>
            <p className="pl-4 text-slate-300">create("future")</p>
            <p>{'</WebForia>'}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
