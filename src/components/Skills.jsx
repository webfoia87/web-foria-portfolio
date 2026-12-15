
import {
  Code2,
  Palette,
  GitBranch,
  Sparkles,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react'

const categories = [
  {
    title: 'Frontend Development',
    subtitle: 'Building modern web experiences',
    icon: Code2,
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Tailwind CSS',
      'Bootstrap'
    ]
  },
  {
    title: 'Design & Creativity',
    subtitle: 'Creating beautiful interfaces',
    icon: Palette,
    skills: [
      'UI/UX Design',
      'Responsive Design',
      'Modern Layouts',
      'Visual Design'
    ]
  },
  {
    title: 'Tools & Technologies',
    subtitle: 'Development workflow and tools',
    icon: GitBranch,
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Web Development'
    ]
  }
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-navy px-5 py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-gold/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-gold/5 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="reveal mb-16 text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-5 py-2 text-xs font-bold tracking-[0.2em] text-gold">
            <Sparkles size={15} />
            MY EXPERTISE
          </span>

          <h2 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
            Skills & <span className="text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">Technologies</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gold" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-400">
            Technologies and tools I use to create modern,
            responsive and user-friendly digital experiences.
          </p>

        </div>

        {/* Skills Cards */}
        <div className="reveal grid gap-7 md:grid-cols-3">

          {categories.map((category, index) => {
            const Icon = category.icon

            return (
              <div
                key={category.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card p-7 shadow-xl shadow-black/20 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-2xl hover:shadow-gold/10"
              >

                {/* Card Top Glow */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Card Header */}
                <div className="mb-8 flex items-center justify-between">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10 text-gold transition-all duration-500 group-hover:rotate-6 group-hover:bg-gold group-hover:text-black group-hover:shadow-lg group-hover:shadow-gold/20">
                    <Icon size={30} />
                  </div>

                  <span className="font-display text-4xl font-bold text-white/10 transition group-hover:text-gold/30">
                    0{index + 1}
                  </span>

                </div>

                {/* Card Content */}
                <h3 className="text-xl font-bold text-white transition group-hover:text-gold">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {category.subtitle}
                </p>

                <div className="my-7 h-px bg-gradient-to-r from-gold/30 via-white/10 to-transparent" />

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-3">

                  {category.skills.map(skill => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-gold"
                      />
                      {skill}
                    </span>
                  ))}

                </div>

                {/* Bottom Arrow */}
                <div className="mt-8 flex justify-end">
                  <ArrowUpRight
                    size={20}
                    className="text-white/20 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold"
                  />
                </div>

              </div>
            )
          })}

        </div>

        {/* Bottom Message */}
        <div className="reveal mt-14 text-center">

          <div className="inline-flex items-center gap-3 rounded-full border border-gold/20 bg-gold/5 px-6 py-3">
            <Sparkles size={17} className="text-gold" />

            <p className="text-sm font-medium text-slate-300">
              Always learning. <span className="text-gold">Always improving.</span>
            </p>

          </div>

        </div>

      </div>
    </section>
  )
}


