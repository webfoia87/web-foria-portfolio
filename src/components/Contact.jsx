
import { useState } from 'react'
import { Mail, MessageCircle, Send } from 'lucide-react'

const empty = { name: '', email: '', subject: '', message: '' }

const FORM_ENDPOINT = 'https://formspree.io/f/xwlbrpzg'

export default function Contact() {
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState('')
  const [submitError, setSubmitError] = useState('')

  const validate = () => {
    const e = {}

    if (f.name.trim().length < 2) {
      e.name = 'Enter your name.'
    }

    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) {
      e.email = 'Enter a valid email address.'
    }

    if (f.subject.trim().length < 3) {
      e.subject = 'Enter a subject.'
    }

    if (f.message.trim().length < 10) {
      e.message = 'Message must be at least 10 characters.'
    }

    return e
  }

  const submit = async ev => {
    ev.preventDefault()

    setSuccess('')
    setSubmitError('')

    const errors = validate()
    setErr(errors)

    if (Object.keys(errors).length) return

    const formData = new FormData(ev.currentTarget)

    setSending(true)

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      })

      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        const message = result.errors
          ?.map(error => error.message)
          .join(' ')

        throw new Error(
          message || 'Message could not be sent. Please try again.'
        )
      }

      setF(empty)
      setErr({})
      setSuccess(
        'Thank you! Your message has been sent successfully.'
      )
    } catch (error) {
      setSubmitError(
        error.message ||
        'Something went wrong. Please try again or contact me on WhatsApp.'
      )
    } finally {
      setSending(false)
    }
  }

  const fld = (k, label, el = 'input') => {
    const C = el
    const id = `contact-${k}`
    const errorId = `${id}-error`

    return (
      <div>
        <label
          htmlFor={id}
          className="block text-sm font-medium text-white"
        >
          {label}
        </label>

        <C
          id={id}
          name={k}
          type={el === 'input' && k === 'email' ? 'email' : undefined}
          autoComplete={
            k === 'name'
              ? 'name'
              : k === 'email'
                ? 'email'
                : undefined
          }
          required
          value={f[k]}
          onChange={e => {
            setF({ ...f, [k]: e.target.value })
            if (err[k]) {
              setErr({ ...err, [k]: '' })
            }
          }}
          aria-invalid={Boolean(err[k])}
          aria-describedby={err[k] ? errorId : undefined}
          className="mt-2 w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-white outline-none transition focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
          rows={el === 'textarea' ? 5 : undefined}
        />

        {err[k] && (
          <p
            id={errorId}
            role="alert"
            className="mt-2 text-sm text-red-400"
          >
            {err[k]}
          </p>
        )}
      </div>
    )
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-navy px-5 py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">

        <div className="reveal">
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold text-white sm:text-4xl"
          >
            Let's Work Together
          </h2>

          <p className="mt-4 text-white/70">
            Have a project in mind? Feel free to contact me.
          </p>

          <div className="mt-8 space-y-5">

            <a
              href="mailto:webvyra87@gmail.com"
              aria-label="Send an email to WEB FORIA"
              className="flex items-center gap-3 text-white/80 transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
            >
              <Mail className="text-gold" aria-hidden="true" />
              <span>webvyra87@gmail.com</span>
            </a>

            <a
              href="https://wa.me/923125052877"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with WEB FORIA on WhatsApp"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-3 font-semibold text-gold transition motion-safe:hover:bg-gold motion-safe:hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Chat on WhatsApp
              <Send size={15} aria-hidden="true" />
            </a>

          </div>
        </div>

        <form
          onSubmit={submit}
          noValidate
          aria-label="Contact form"
          className="reveal space-y-4 rounded-2xl border border-white/10 bg-card p-6"
        >
          {fld('name', 'Name')}
          {fld('email', 'Email')}
          {fld('subject', 'Subject')}
          {fld('message', 'Message', 'textarea')}

          {success && (
            <p
              role="status"
              aria-live="polite"
              className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400"
            >
              {success}
            </p>
          )}

          {submitError && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className="flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-black transition motion-safe:hover:bg-gold2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={18} aria-hidden="true" />
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>

      </div>
    </section>
  )
}
