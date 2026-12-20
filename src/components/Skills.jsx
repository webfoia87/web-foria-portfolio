
import {
  Code2,
  Palette,
  GitBranch,
  Sparkles,
  ArrowUpRight,
  MonitorSmartphone,
  Layout,
  Eye
} from 'lucide-react'

const categories = [
  {
    title: 'Frontend Development',
    subtitle: 'Building modern web experiences',
    icon: Code2,
    skills: [
      { name: 'HTML5', logo: 'html5' },
      { name: 'CSS3', logo: 'css' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'React.js', logo: 'react' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
      { name: 'Bootstrap', logo: 'bootstrap' }
    ]
  },
  {
    title: 'Design & Creativity',
    subtitle: 'Creating beautiful interfaces',
    icon: Palette,
    skills: [
      { name: 'UI/UX Design', icon: Palette },
      { name: 'Responsive Design', icon: MonitorSmartphone },
      { name: 'Modern Layouts', icon: Layout },
      { name: 'Visual Design', icon: Eye }
    ]
  },
  {
    title: 'Tools & Technologies',
    subtitle: 'Development workflow and tools',
    icon: GitBranch,
    skills: [
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github' },
      { name: 'VS Code', logo: 'visualstudiocode' },
      { name: 'Web Development', icon: Code2 }
    ]
  }
]

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-navy px-5 py-24 sm:py-28"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-gold/5 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-gold/5 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="reveal mb-14 text-center sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-5 py-2 text-xs font-bold tracking-[0.2em] text-gold">
            <Sparkles size={15} aria-hidden="true" />
            MY EXPERTISE
          </span>

          <h2
            id="skills-heading"
            className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl"
          >
            Skills &{' '}
            <span className="text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              Technologies
            </span>
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-1 w-20 rounded-full bg-gold"
          />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Technologies and tools I use to create modern,
            responsive and user-friendly digital experiences.
          </p>
        </div>

        {/* Skills Cards */}
        <div className="reveal grid items-stretch gap-7 md:grid-cols-3">

          {categories.map((category, index) => {
            const Icon = category.icon

            return (
              <article
                key={category.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-card p-6 shadow-xl shadow-black/20 transition-all duration-500 motion-safe:hover:-translate-y-2 hover:border-gold/50 hover:shadow-2xl hover:shadow-gold/10 sm:p-7"
              >

                {/* Card Top Glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                />

                {/* Card Header */}
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10 text-gold transition-all duration-500 motion-safe:group-hover:rotate-6 group-hover:bg-gold group-hover:text-black">
                    <Icon size={30} aria-hidden="true" />
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-display text-4xl font-bold text-white/10 transition group-hover:text-gold/30"
                  >
                    0{index + 1}
                  </span>
                </div>

                {/* Card Content */}
                <h3 className="text-xl font-bold text-white transition group-hover:text-gold">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/70">
                  {category.subtitle}
                </p>

                <div
                  aria-hidden="true"
                  className="my-7 h-px bg-gradient-to-r from-gold/30 via-white/10 to-transparent"
                />

                {/* Skill Tags */}
                <ul className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon

                    return (
                      <li
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm font-medium text-white/85 transition-all duration-300 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                      >
                        {skill.logo ? (
                          <img
                            src={`https://cdn.simpleicons.org/${skill.logo}`}
                            alt=""
                            aria-hidden="true"
                            width="18"
                            height="18"
                            loading="lazy"
                            decoding="async"
                            className="h-[18px] w-[18px] shrink-0 object-contain"
                          />
                        ) : (
                          <SkillIcon
                            size={17}
                            className="shrink-0 text-gold"
                            aria-hidden="true"
                          />
                        )}

                        {skill.name}
                      </li>
                    )
                  })}
                </ul>

                {/* Bottom Arrow */}
                <div className="mt-auto flex justify-end pt-8">
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-white/20 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold"
                  />
                </div>

              </article>
            )
          })}

        </div>

        {/* Bottom Message */}
        <div className="reveal mt-14 text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-gold/20 bg-gold/5 px-6 py-3">
            <Sparkles size={17} className="text-gold" aria-hidden="true" />

            <p className="text-sm font-medium text-white/80">
              Always learning.{' '}
              <span className="text-gold">Always improving.</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
