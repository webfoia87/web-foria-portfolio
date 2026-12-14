import { useState } from 'react'
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data/profile'
const { github, linkedin, email } = profile.links
const short = u => u.replace(/^https?:\/\/(www\.)?/, '')
const empty = { name:'', email:'', subject:'', message:'' }
export default function Contact() {
  const [f, setF] = useState(empty); const [err, setErr] = useState({}); const [ok, setOk] = useState(false)
  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.'
    if (f.subject.trim().length < 3) e.subject = 'Enter a subject.'
    if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
    return e
  }
  const submit = ev => {
    ev.preventDefault(); const e = validate(); setErr(e); setOk(false)
    // No backend is connected: connect Formspree, EmailJS or your own API here before going live.
    if (!Object.keys(e).length) setOk(true)
  }
  const fld = (k, label, el = 'input') => {
    const C = el, base = 'mt-1 w-full rounded-lg border border-white/15 bg-ink px-4 py-3 outline-none focus:border-gold'
    return (<label className="block text-sm">{label}
      <C name={k} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} className={base} {...(el === 'textarea' ? { rows: 5 } : {})} aria-invalid={!!err[k]} />
      {err[k] && <span role="alert" className="text-xs text-red-400">{err[k]}</span>}</label>)
  }
  return (
    <section id="contact" className="bg-navy px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div className="reveal"><h2 className="font-display text-3xl font-bold sm:text-4xl">Let's Work Together</h2>
          <ul className="mt-8 space-y-4 text-slate-300">
            {email && <li><a className="flex items-center gap-3 hover:text-gold" href={`mailto:${email}`}><Mail className="text-gold" />{email}</a></li>}
            {github && <li><a className="flex items-center gap-3 hover:text-gold" href={github}><Github className="text-gold" />{short(github)}</a></li>}
            {linkedin && <li><a className="flex items-center gap-3 hover:text-gold" href={linkedin}><Linkedin className="text-gold" />{short(linkedin)}</a></li>}
            <li><a className="flex items-center gap-3 hover:text-gold" href="https://wa.me/00000000000"><MessageCircle className="text-gold" />WhatsApp (placeholder number)</a></li>
          </ul></div>
        <form onSubmit={submit} noValidate className="reveal space-y-4 rounded-2xl border border-white/10 bg-card p-6">
          {fld('name', 'Name')}{fld('email', 'Email')}{fld('subject', 'Subject')}{fld('message', 'Message', 'textarea')}
          <button className="rounded-full bg-gold px-6 py-3 font-bold text-ink hover:bg-gold2">Send Message</button>
          {ok && <p role="status" className="text-sm text-gold2">Form is valid. No backend is connected yet, so nothing was sent. See README to connect an email service.</p>}
        </form>
      </div>
    </section>
  )
}
