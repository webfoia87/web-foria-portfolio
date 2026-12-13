import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { site } from '../data/site'
const empty = { name: '', email: '', subject: '', message: '', 'bot-field': '' }
export default function Contact() {
  const [f, setF] = useState(empty), [err, setErr] = useState({}), [st, setSt] = useState('idle')
  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) e.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) e.message = 'Write at least 10 characters.'
    return e
  }
  // Netlify Forms by default (hidden form in index.html). Set VITE_FORM_ENDPOINT (e.g. Formspree) to use another service.
  const submit = async ev => {
    ev.preventDefault(); const e = validate(); setErr(e); setSt('idle'); if (Object.keys(e).length) return
    setSt('sending')
    try {
      const ep = import.meta.env.VITE_FORM_ENDPOINT
      const res = ep
        ? await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(f) })
        : await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...f }).toString() })
      if (!res.ok) throw new Error('bad response')
      setSt('ok'); setF(empty)
    } catch { setSt('err') }
  }
  const fld = (k, label, el = 'input') => {
    const C = el, base = 'mt-1 w-full rounded-lg border border-white/15 bg-ink px-4 py-3 outline-none transition focus:border-gold'
    return (<label className="block text-sm font-medium">{label}
      <C name={k} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} className={base} {...(el === 'textarea' ? { rows: 5 } : {})} aria-invalid={!!err[k]} />
      {err[k] && <span role="alert" className="text-xs text-red-400">{err[k]}</span>}</label>)
  }
  return (
    <section id="contact" className="bg-navy px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div className="reveal">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Let's Work Together</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-300">Have a website idea or a project in mind? Send me a message and I'll reply by email.</p>
          <a className="mt-8 inline-flex items-center gap-3 text-lg hover:text-gold" href={`mailto:${site.email}`}><span className="rounded-full bg-gold/10 p-3 text-gold"><Mail size={20} /></span>{site.email}</a>
        </div>
        <form onSubmit={submit} noValidate className="reveal space-y-4 rounded-2xl border border-white/10 bg-card p-6 shadow-xl shadow-black/30">
          <p hidden><label>Leave empty<input name="bot-field" value={f['bot-field']} onChange={e => setF({ ...f, 'bot-field': e.target.value })} tabIndex="-1" autoComplete="off" /></label></p>
          {fld('name', 'Name')}{fld('email', 'Email')}{fld('subject', 'Subject')}{fld('message', 'Message', 'textarea')}
          <button disabled={st === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-bold text-ink transition hover:bg-gold2 disabled:opacity-60"><Send size={16} />{st === 'sending' ? 'Sending…' : 'Send Message'}</button>
          {st === 'ok' && <p role="status" className="text-sm text-gold2">Message sent. Thank you, I'll get back to you soon.</p>}
          {st === 'err' && <p role="alert" className="text-sm text-red-400">The message could not be sent. Please try again or email me at {site.email}.</p>}
        </form>
      </div>
    </section>
  )
}
