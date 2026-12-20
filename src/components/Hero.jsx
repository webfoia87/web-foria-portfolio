
import FloatingBubbles from './FloatingBubbles'
import {
  Github,
  Mail,
  Instagram,
  Linkedin,
  ArrowDown,
  Sparkles,
  Code2
} from 'lucide-react'

export const socials = [
  [Github, 'GitHub', 'https://github.com/webfoia87'],
  [Instagram, 'Instagram', 'https://www.instagram.com/webforia87/'],
  [Linkedin, 'LinkedIn', 'https://www.linkedin.com/in/jasim-ali-595862457/'],
  [Mail, 'Email', 'mailto:webvyra87@gmail.com']
]

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-ink via-navy to-ink px-5 pb-16 pt-28"
    >
      {/* Background Effects */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <FloatingBubbles />

        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-gold/5 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)',
            backgroundSize: '55px 55px'
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-2">

        {/* Left Content */}
        <div className="reveal relative z-20">

          {/* Profile Chip */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-card/80 py-2 pl-2 pr-5 shadow-lg shadow-gold/5 backdrop-blur-md">

            <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-gold shadow-md shadow-gold/20">
              <img
                src="/images/jasim-profile.webp"
                alt="Portrait of Jasim Ali"
                width="48"
                height="48"
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Jasim Ali
              </p>
              <p className="text-xs font-medium text-gold">
                WEB FORIA · Web Developer
              </p>
            </div>

            <Sparkles
              size={17}
              className="ml-1 text-gold"
              aria-hidden="true"
            />
          </div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold shadow-[0_0_25px_rgba(212,175,55,0.10)]">
            <Sparkles size={16} aria-hidden="true" />
            WELCOME TO WEB FORIA
          </div>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.12] tracking-tight text-white"
          >
            Websites That Help

            <span className="mt-2 block bg-gradient-to-r from-gold via-yellow-100 to-gold bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(212,175,55,0.25)]">
              Your Business
            </span>

            <span className="mt-2 block text-white">
              Stand Out.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-white/80 sm:text-lg">
            I'm Jasim Ali, a Web Developer at WEB FORIA. I create
            modern, fast and mobile-friendly websites that help
            businesses build trust, showcase their services and
            connect with more customers.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-yellow-200 px-7 py-3.5 font-bold text-ink shadow-[0_0_25px_rgba(212,175,55,0.25)] transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(212,175,55,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              View My Projects
              <ArrowDown
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gold/50 bg-white/5 px-7 py-3.5 font-bold text-gold backdrop-blur-md transition duration-300 motion-safe:hover:-translate-y-1 hover:border-gold hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Contact Me
            </a>

          </div>

          {/* Social Links */}
          <div
            role="group"
            aria-label="Social and email links"
            className="mt-9 flex items-center gap-4"
          >
            {socials.map(([Icon, name, link]) => {
              const external = ['GitHub', 'Instagram', 'LinkedIn'].includes(name)

              return (
                <a
                  key={name}
                  href={link}
                  aria-label={
                    external
                      ? `Visit WEB FORIA on ${name} (opens in a new tab)`
                      : 'Send an email to WEB FORIA'
                  }
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 backdrop-blur-md transition duration-300 motion-safe:hover:-translate-y-1 hover:border-gold hover:text-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <Icon size={19} aria-hidden="true" />
                </a>
              )
            })}
          </div>

        </div>

        {/* Decorative Code Card */}
        <div
          aria-hidden="true"
          className="reveal relative z-10 mx-auto w-full max-w-md [perspective:1200px]"
        >

          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-gold/15 via-transparent to-gold/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-[#111111]/95 shadow-[0_0_50px_rgba(212,175,55,0.12)] backdrop-blur-xl [transform:rotate(1.5deg)] transition-all duration-500 ease-out motion-safe:hover:[transform:rotate(0deg)] hover:border-gold/50 hover:shadow-[0_0_60px_rgba(212,175,55,0.18)]">

            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-white/30" />
                <span className="h-3 w-3 rounded-full bg-white/50" />
                <span className="h-3 w-3 rounded-full bg-gold" />
              </div>

              <span className="font-mono text-xs text-white/70">
                webforia.jsx
              </span>

              <Code2 size={17} className="text-gold" />
            </div>

            {/* Code Content */}
            <div className="space-y-5 p-6 font-mono text-xs sm:p-9 sm:text-sm">

              <p className="text-gold/80">
                // Building digital experiences
              </p>

              <p className="text-gold">
                const developer = {'{'}
              </p>

              <div className="space-y-4 pl-5">
                <p className="text-white/80">
                  name: <span className="text-gold">'Jasim Ali'</span>,
                </p>

                <p className="text-white/80">
                  brand: <span className="text-gold">'WEB FORIA'</span>,
                </p>

                <p className="break-words text-white/80">
                  skills: <span className="text-gold">['React', 'JavaScript', 'CSS']</span>,
                </p>

                <p className="text-white/80">
                  passion: <span className="text-gold">'Web Development'</span>
                </p>
              </div>

              <p className="text-gold">{'}'}</p>

              {/* Status */}
              <div className="mt-7 rounded-xl border border-gold/20 bg-gold/5 p-4">
                <p className="flex items-center gap-2 text-sm text-gold">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-gold" />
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
