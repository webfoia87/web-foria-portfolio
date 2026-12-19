
import { useEffect } from 'react'
import {
  BriefcaseBusiness,
  PanelsTopLeft,
  ShoppingBag,
  RefreshCw,
  CheckCircle2,
  ArrowUpRight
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
      'Online store interfaces where customers can explore products, view details and experience a smooth shopping journey.',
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

function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-ink px-5 py-24 sm:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section heading */}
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

        {/* Service cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article
                key={service.number}
                className="reveal group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-[0_15px_45px_rgba(212,175,55,0.10)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Card glow */}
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

        {/* Bottom CTA */}
        <div className="reveal mt-14 text-center">
          <p className="text-sm text-neutral-300 sm:text-base">
            Have a project in mind? Let's discuss your ideas.
          </p>

          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-gold2 hover:shadow-[0_8px_30px_rgba(212,175,55,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </a>
        </div>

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
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
