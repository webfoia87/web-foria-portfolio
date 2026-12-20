
import {
  Code2,
  Laptop,
  Target,
  Rocket,
  CheckCircle2,
  Sparkles
} from 'lucide-react'

export default function About() {
  const highlights = [
    'Responsive Website Development',
    'Modern UI/UX Design',
    'Clean & Reusable Code',
    'User-Friendly Experiences'
  ]

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-6xl px-5 py-28"
    >
      <div className="reveal grid items-start gap-12 md:grid-cols-[0.9fr_1.3fr] md:gap-16">

        {/* Profile Card */}
        <div className="relative mx-auto w-full max-w-sm md:mt-0">

          <div
            aria-hidden="true"
            className="absolute -inset-3 rotate-6 rounded-3xl border border-gold/30 transition duration-500 hover:rotate-3"
          />

          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-3xl bg-gold/5 blur-xl"
          />

          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-card p-7 text-center shadow-2xl shadow-black/40">

            <div aria-hidden="true" className="absolute right-5 top-5 text-gold/70">
              <Sparkles size={22} />
            </div>

            <div className="relative mx-auto w-64 overflow-hidden rounded-3xl border border-gold/40 shadow-xl shadow-gold/10 md:w-full">
              <img
                src="/images/jasim-profile.webp"
                alt="Portrait of Jasim Ali, WEB FORIA web developer"
                width="320"
                height="320"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <h3 className="mt-7 font-display text-3xl font-bold text-white">
              Jasim Ali
            </h3>

            <p className="mt-2 font-medium text-gold">
              Web Developer
            </p>

            <div
              aria-hidden="true"
              className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent"
            />

            <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-300">
              <Code2 size={18} className="text-gold" aria-hidden="true" />
              WEB FORIA
            </div>

          </div>
        </div>

        {/* About Content */}
        <div className="min-w-0 md:pt-1">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-4 py-2">
            <Sparkles size={15} className="text-gold" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">
              GET TO KNOW ME
            </p>
          </div>

          <h2
            id="about-heading"
            className="font-display text-4xl font-bold text-white sm:text-5xl"
          >
            About <span className="text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.25)]">Me</span>
          </h2>

          <div
            aria-hidden="true"
            className="mt-5 h-1 w-20 rounded-full bg-gold"
          />

          <p className="mt-7 leading-8 text-slate-300">
            I'm Jasim Ali, a passionate web developer focused on
            creating modern, responsive and user-friendly websites.
            I enjoy transforming creative ideas into beautiful
            and functional digital experiences.
          </p>

          <p className="mt-4 leading-8 text-slate-300">
            Through WEB FORIA, my goal is to help businesses
            establish a professional online presence with
            clean design and reliable web experiences.
          </p>

          {/* Highlights */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map(item => (
              <div
                key={item}
                className="group flex items-center gap-3 rounded-xl border border-white/5 bg-card/70 p-3 transition duration-300 hover:border-gold/30 hover:bg-gold/5"
              >
                <CheckCircle2
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 text-gold transition group-hover:scale-110"
                />
                <span className="text-sm text-slate-300 transition group-hover:text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Approach and Goals */}
          <div className="mt-9 grid gap-5 sm:grid-cols-2">

            <div className="group rounded-2xl border border-white/10 bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5">

              <div
                aria-hidden="true"
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10"
              >
                <Target className="text-gold" size={26} />
              </div>

              <h3 className="font-bold text-white">
                My Approach
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Understanding client needs and building
                clean, responsive digital solutions.
              </p>

            </div>

            <div className="group rounded-2xl border border-white/10 bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5">

              <div
                aria-hidden="true"
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10"
              >
                <Rocket className="text-gold" size={26} />
              </div>

              <h3 className="font-bold text-white">
                My Goals
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Continuously learning and creating
                meaningful digital experiences.
              </p>

            </div>

          </div>

          {/* Contact Button */}
          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 font-bold text-black shadow-lg shadow-gold/10 transition duration-300 hover:-translate-y-1 hover:bg-gold2 hover:shadow-gold/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Let's Work Together
            <Laptop
              size={19}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>
      </div>
    </section>
  )
}
