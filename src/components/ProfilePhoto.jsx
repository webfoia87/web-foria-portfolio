import { useState } from 'react'
import { profile, initials } from '../data/profile'

// Framed portrait. Falls back to initials when no photo is set or it fails to load.
export default function ProfilePhoto() {
  const [failed, setFailed] = useState(false)
  const showPhoto = profile.photo && !failed
  return (
    <figure className="relative mx-auto aspect-[4/5] w-64 sm:w-72 lg:w-80">
      <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2rem] border border-gold/40 transition-transform duration-700 group-hover:rotate-6" />
      <div aria-hidden className="absolute -inset-3 -rotate-2 rounded-[2rem] border border-white/5" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-gold/30 bg-gradient-to-br from-card via-navy to-ink shadow-2xl shadow-black/50">
        {showPhoto ? (
          <img src={profile.photo} alt={profile.photoAlt} onError={() => setFailed(true)} className="h-full w-full object-cover" width="320" height="400" />
        ) : (
          <div role="img" aria-label={`${profile.name} — profile photo placeholder`} className="flex h-full w-full flex-col items-center justify-center gap-3">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.18),transparent_60%)]" />
            <span className="relative font-display text-7xl font-bold text-gold sm:text-8xl">{initials}</span>
            <span className="relative text-xs uppercase tracking-[0.25em] text-slate-500">Photo coming soon</span>
          </div>
        )}
      </div>
      {profile.role && (
        <figcaption className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/40 bg-ink/90 px-5 py-2 text-sm font-medium text-gold backdrop-blur">
          {profile.role}
        </figcaption>
      )}
    </figure>
  )
}
