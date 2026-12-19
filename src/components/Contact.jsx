
import { useState } from 'react'
import { Mail, MessageCircle, Send } from 'lucide-react'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})

  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) e.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
    return e
  }

  const submit = ev => {
    ev.preventDefault()
    const errors = validate()
    setErr(errors)
    if (Object.keys(errors).length) return

    const body = `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`
    const mailto = `mailto:webvyra87@gmail.com?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  const fld = (k, label, el = 'input') => {
    const C = el
    return (
      <label className="block text-sm text-white">
        {label}
        <C
          name={k}
          value={f[k]}
          onChange={e => setF({ ...f, [k]: e.target.value })}
          className="mt-2 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-white outline-none transition focus:border-gold"
          rows={el === 'textarea' ? 5 : undefined}
        />
        {err[k] && <span className="text-xs text-red-400">{err[k]}</span>}
      </label>
    )
  }

  return (
    <section id="contact" className="bg-navy px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">

        <div className="reveal">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Let's Work Together
          </h2>

          <p className="mt-4 text-white/70">
            Have a project in mind? Feel free to contact me.
          </p>

          <div className="mt-8 space-y-5">

            <a
              href="mailto:webvyra87@gmail.com"
              className="flex items-center gap-3 text-white/80 transition hover:text-gold"
            >
              <Mail className="text-gold" />
              <span>webvyra87@gmail.com</span>
            </a>

            <a
              href="https://wa.me/923125052877"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-3 font-semibold text-gold transition hover:bg-gold hover:text-black"
            >
              <MessageCircle size={19} />
              Chat on WhatsApp
              <Send size={15} />
            </a>

          </div>
        </div>

        <form
          onSubmit={submit}
          noValidate
          className="reveal space-y-4 rounded-2xl border border-white/10 bg-card p-6"
        >
          {fld('name', 'Name')}
          {fld('email', 'Email')}
          {fld('subject', 'Subject')}
          {fld('message', 'Message', 'textarea')}

          <button
            type="submit"
            className="flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-black transition hover:bg-gold2"
          >
            <Send size={18} />
            Send Message
          </button>
        </form>

      </div>
    </section>
  )
}
