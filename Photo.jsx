import { site } from '../data/site'
// Uses /public/images/profile.jpg when you add it; falls back to the labelled placeholder until then.
export default function Photo({ className = '', eager = false }) {
  return <img src={site.photo} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/profile.svg' }}
    alt="Portrait of Jasim Ali" width="400" height="400" loading={eager ? 'eager' : 'lazy'} className={`aspect-square w-full object-cover ${className}`} />
}
