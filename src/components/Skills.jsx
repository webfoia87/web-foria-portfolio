
import {
  Code2,
  Palette,
  Smartphone,
  GitBranch,
  Github,
  Atom,
  Wind,
  LayoutGrid,
  PenTool,
  Sparkles,
  CheckCircle2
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
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        <div className="reveal mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-2 text-sm font-semibold text-gold">
            <Sparkles size={15} />
            MY EXPERTISE
          </span>

          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Skills & <span className="text-gold">Technologies</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Technologies and tools I use to create modern,
            responsive and user-friendly digital experiences.
          </p>
        </div>

        <div className="reveal grid gap-7 md:grid-cols-3">

          {categories.map((category, index) => {
            const Icon = category.icon

            return (
              <div
                key={category.title}
                className="group rounded-3xl border border-white/10 bg-card p-7 transition-all duration-300 hover:-translate-y-2 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-ink">
                    <Icon size={28} />
                  </div>

                  <span className="font-display text-3xl font-bold text-white/10">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  {category.subtitle}
                </p>

                <div className="my-6 h-px bg-white/10" />

                <div className="flex flex-wrap gap-3">
                  {category.skills.map(skill => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-navy px-3 py-2 text-sm text-slate-300 transition hover:border-gold/40 hover:text-gold"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-gold"
                      />
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            )
          })}

        </div>

        <div className="reveal mt-12 text-center">
          <p className="text-sm text-slate-400">
            <span className="text-gold">✦</span>
            Always learning. Always improving.
          </p>
        </div>

      </div>
    </section>
  )
}
+9
