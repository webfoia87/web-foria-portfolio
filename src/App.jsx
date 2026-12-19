
import { useEffect } from 'react'
import {
  BriefcaseBusiness,
  PanelsTopLeft,
  ShoppingBag,
  RefreshCw,
  CheckCircle2,
  ArrowUpRight,
  MessageCircle,
  Palette,
  Code2,
  Rocket,
  ChevronDown,
  Smartphone
} from 'lucide-react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const services = [
  {
    number: '01',
    icon: BriefcaseBusiness,
    title: 'Business Websites',
    description:
      'Professional websites that introduce your business, showcase your services and help customers connect with you.',
    features: [
      'Modern business design',
      'About and services pages',
      'Contact section',
      'Mobile-friendly layout'
    ]
  },
  {
    number: '02',
    icon: PanelsTopLeft,
    title: 'Landing Pages',
    description:
      'Clean and focused landing pages designed to present your offer clearly and encourage visitors to take action.',
    features: [
      'Eye-catching hero section',
      'Clear call-to-action',
      'Responsive design',
      'Organized content layout'
    ]
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'E-commerce Websites',
    description:
      'Online store interfaces where customers can explore products, view details and enjoy a smooth shopping experience.',
    features: [
      'Product listing layouts',
      'Product detail pages',
      'Shopping cart interface',
      'Responsive storefront'
    ]
  },
  {
    number: '04',
    icon: RefreshCw,
    title: 'Website Redesign',
    description:
      'Give an existing website a fresh, modern look with improved layout, readability and mobile experience.',
    features: [
      'Modern visual design',
      'Improved page layout',
      'Better mobile experience',
      'Consistent brand styling'
    ]
  }
]

const processSteps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Discussion',
    description:
      'First, I understand your business, goals, requirements and the type of website you need.'
  },
  {
    number: '02',
    icon: Palette,
    title: 'Design',
    description:
      'I plan the website layout, colors and visual style to create a clear and professional experience.'
  },
  {
    number: '03',
    icon: Code2,
    title: 'Development',
    description:
      'I turn the approved design into a responsive website with organized content and functionality.'
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Launch',
    description:
      'I check the website across screen sizes, make final adjustments and prepare it for publishing.'
  }
]

const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer:
      'The timeline depends on the size and features of the project. A simple website may take a few days, while a larger website can take longer. We can discuss the timeline before starting.'
  },
  {
    question: 'Do you provide revisions?',
    answer:
      'Yes. Revision requirements can be discussed before the project starts so that expectations and the agreed scope are clear.'
  },
  {
    question: 'How much does a website cost?',
    answer:
      'The price depends on the design, number of pages and functionality required. Contact me with your project details to discuss a suitable quote.'
  },
  {
    question: 'Will my website work on mobile devices?',
    answer:
      'I build responsive layouts designed to adapt to mobile phones, tablets and desktop screens.'
  },
  {
    question: 'Do you provide website maintenance?',
    answer:
      'Maintenance and future updates can be discussed according to your requirements and the scope of the project.'
  },
  {
    question: 'How can I get started?',
    answer:
      'Simply use the contact section to tell me about your idea, your business and the type of website you need. We can discuss the next steps.'
  }
]

const reasons = [
  {
    number: '01',
    icon: Smartphone,
    title: 'Responsive Design',
    description:
      'Websites designed to adapt smoothly to mobile phones, tablets and desktop screens.'
  },
  {
    number: '02',
    icon: Code2,
    title: 'Clean Code',
    description:
      'Organized and maintainable code to keep website structure clear and manageable.'
  },
  {
    number: '03',
    icon: Palette,
    title: 'Modern Design',
    description:
      'Clean layouts, thoughtful details and professional visual styling for your brand.'
  },
  {
    number: '04',
    icon: MessageCircle,
    title: 'Clear Communication',
    description:
      'Direct communication and project updates to keep expectations clear throughout the work.'
  }
]

function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-ink px-5 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-gold sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-gold" />
            WHAT I OFFER
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Services That Help
            <span className="block text-gold">
              Your Business Grow
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-neutral-300 sm:text-base">
            I build modern digital experiences that help businesses
            establish their online presence and connect with customers.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article
                key={service.number}
                className="reveal group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_15px_45px_rgba(212,175,55,0.10)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-black">
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <span className="font-display text-2xl font-bold text-white/20 transition-colors group-hover:text-gold/60">
                    {service.number}
                  </span>
                </div>

                <h3 className="relative z-10 mt-7 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="relative z-10 mt-3 text-sm leading-7 text-neutral-300">
                  {service.description}
                </p>

                <div className="relative z-10 my-6 h-px bg-white/10" />

                <ul className="relative z-10 mb-7 space-y-3">
                  {service.features.map(feature => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-neutral-300"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-gold"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="relative z-10 mt-auto inline-flex items-center justify-between border-t border-white/10 pt-5 text-sm font-bold text-gold transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
                >
                  Get Started
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </article>
            )
          })}
        </div>

        <div className="reveal mt-14 text-center">
          <p className="text-sm text-neutral-300 sm:text-base">
            Have a project in mind? Let's discuss your ideas.
          </p>

          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-gold2 hover:shadow-[0_8px_30px_rgba(212,175,55,0.2)]"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#101010] px-5 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-gold sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-gold" />
            HOW I WORK
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            From Idea to
            <span className="block text-gold">Launch</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-neutral-300 sm:text-base">
            A simple and organized process to turn your website
            idea into a professional digital experience.
          </p>
        </div>

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block"
          />

          {processSteps.map((step, index) => {
            const Icon = step.icon

            return (
              <article
                key={step.number}
                className="reveal group relative rounded-2xl border border-white/10 bg-[#171717] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_15px_45px_rgba(212,175,55,0.08)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-[#111111] text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-black">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="font-display text-3xl font-bold text-white/15 transition-colors group-hover:text-gold/60">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-neutral-300">
                  {step.description}
                </p>

                {index !== processSteps.length - 1 && (
                  <div className="mt-7 flex items-center gap-2 text-xs font-semibold tracking-wider text-gold/70">
                    NEXT STEP
                    <ArrowUpRight size={15} />
                  </div>
                )}
              </article>
            )
          })}
        </div>

        <div className="reveal mt-14 text-center">
          <p className="text-sm text-neutral-300 sm:text-base">
            Ready to turn your idea into a website?
          </p>

          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold bg-transparent px-7 py-3.5 text-sm font-bold text-gold transition-all duration-300 hover:bg-gold hover:text-black"
          >
            Let's Talk
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

function WhyChoose() {
  return (
    <section
      id="why-choose-me"
      className="relative overflow-hidden bg-ink px-5 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-gold sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-gold" />
            WHY WORK WITH ME
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Why Choose
            <span className="block text-gold">WEB FORIA?</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-neutral-300 sm:text-base">
            I focus on creating professional websites with thoughtful design,
            clear structure and a smooth user experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <article
                key={reason.number}
                className="reveal group rounded-2xl border border-white/10 bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_15px_45px_rgba(212,175,55,0.08)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-black">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <span className="font-display text-2xl font-bold text-white/20 transition-colors group-hover:text-gold/60">
                    {reason.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-white">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-300">
                  {reason.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-ink px-5 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-gold sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-gold" />
            FAQ
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Frequently Asked
            <span className="block text-gold">Questions</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-neutral-300 sm:text-base">
            Have questions about working together? Here are some
            helpful answers to get you started.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="reveal group rounded-2xl border border-white/10 bg-card transition-all duration-300 open:border-gold/40 open:shadow-[0_8px_30px_rgba(212,175,55,0.06)]"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="text-sm font-bold leading-6 text-white transition-colors group-hover:text-gold sm:text-base">
                  {faq.question}
                </span>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-all duration-300 group-open:rotate-180 group-open:bg-gold group-open:text-black">
                  <ChevronDown size={19} />
                </span>
              </summary>

              <div className="px-5 pb-6 sm:px-6">
                <div className="mb-4 h-px bg-white/10" />

                <p className="text-sm leading-7 text-neutral-300 sm:text-base">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="reveal mt-12 rounded-2xl border border-gold/20 bg-card p-7 text-center sm:p-10">
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-neutral-300">
            Feel free to contact me. Let's discuss your website
            project and find the right solution.
          </p>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-gold2"
          >
            Contact Me
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#101010] px-5 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="reveal relative z-10 mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gold/30 bg-card px-6 py-14 text-center shadow-[0_15px_60px_rgba(212,175,55,0.08)] sm:px-12 sm:py-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-gold sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-gold" />
          HAVE A PROJECT IN MIND?
        </span>

        <h2 className="mx-auto mt-7 max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
          Let's Build Your
          <span className="block text-gold">Website Together.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base">
          Have an idea for your business or next project?
          Let's discuss your goals and create a professional online presence.
        </p>

        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-gold2 hover:shadow-[0_10px_35px_rgba(212,175,55,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          Let's Talk About Your Project
          <ArrowUpRight size={19} />
        </a>

        <p className="mt-6 text-xs font-medium tracking-wide text-neutral-400 sm:text-sm">
          WEB FORIA · Turning Ideas Into Digital Experiences
        </p>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach(element => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <WhyChoose />
        <Skills />
        <Projects />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
