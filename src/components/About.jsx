
import { Code2, Laptop, Target, Rocket, CheckCircle2 } from 'lucide-react'

export default function About() {
  const highlights = [
    'Responsive Website Development',
    'Modern UI/UX Design',
    'Clean & Reusable Code',
    'User-Friendly Experiences'
  ]

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24">

      <div className="reveal grid items-center gap-14 md:grid-cols-[0.9fr_1.3fr]">

        {/* Profile Card */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rotate-6 rounded-3xl border border-gold/30" />

          <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-card p-8 text-center">
            <img
              src="/images/profile.svg"
              alt="Jasim Ali profile"
              width="320"
              height="320"
              loading="lazy"
              className="mx-auto w-56 rounded-2xl"
            />

            <h3 className="mt-6 font-display text-2xl font-bold text-white">
              Jasim Ali
            </h3>

            <p className="mt-2 text-gold">
              Web Developer
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-400">
              <Code2 size={17} className="text-gold" />
              WEB FORIA
            </div>
          </div>
        </div>

        {/* About Content */}
        <div>
          <p className="mb-3 font-semibold tracking-widest text-gold">
            GET TO KNOW ME
          </p>

          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            About <span className="text-gold">Me</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-300">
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
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {highlights.map(item => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={19} className="shrink-0 text-gold" />
                <span className="text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>

          {/* Approach and Goals */}
          <div className="mt-9 grid gap-5 sm:grid-cols-2">

            <div className="rounded-2xl border border-white/10 bg-card p-5 transition hover:border-gold/40">
              <Target className="mb-3 text-gold" size={27} />
              <h3 className="font-bold text-white">My Approach</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Understanding client needs and building
                clean, responsive digital solutions.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-card p-5 transition hover:border-gold/40">
              <Rocket className="mb-3 text-gold" size={27} />
              <h3 className="font-bold text-white">My Goals</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Continuously learning and creating
                meaningful digital experiences.
              </p>
            </div>

          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-bold text-ink transition hover:bg-gold2"
          >
            Let's Work Together
            <Laptop size={18} />
          </a>

        </div>
      </div>
    </section>
  )
}
