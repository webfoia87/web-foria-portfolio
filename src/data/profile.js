/*
 * ─────────────────────────────────────────────────────────────
 *  YOUR PERSONAL INFORMATION — edit this file only.
 * ─────────────────────────────────────────────────────────────
 *  Everything shown in the navbar, hero, About section, CV area
 *  and footer is read from here. Values in [square brackets] are
 *  placeholders: replace them with your real details.
 *
 *  Leave a field as an empty string ('') or null to hide it.
 */
export const profile = {
  // Full name, shown in the hero and footer.
  name: 'Jasim Ali',
  // Logo text in the navbar/footer: brand + brandSuffix → "Jasim Ali.dev".
  brand: 'Jasim Ali',
  brandSuffix: '.dev',

  // Your professional title.
  role: 'Web Developer',
  // Optional, e.g. "City, Country". Leave '' to hide.
  location: '',
  // Optional availability badge text. Leave '' to hide.
  availability: 'Open to new projects',

  // One-sentence headline under your name.
  tagline:
    'I build modern, responsive and user-friendly websites that help businesses grow online.',

  // Profile photo. Put your image in /public/images and set the path,
  // e.g. '/images/profile.jpg'. Leave null to show your initials instead.
  photo: null,
  photoAlt: 'Portrait of Jasim Ali',

  // About Me paragraphs.
  about: [
    "I'm Jasim Ali, a passionate web developer focused on creating modern, responsive and user-friendly websites. I enjoy turning creative ideas into functional digital experiences.",
  ],
  approach:
    "I start with the client's goal, design a clean layout, and build with reusable, readable code that works on every screen size.",
  goals:
    'To keep learning, deliver reliable websites, and help businesses build a strong online presence.',

  // Short highlights shown as cards in the About section.
  // These describe how you work — add or remove freely.
  highlights: [
    { title: 'Responsive by default', text: 'Layouts that adapt to phones, tablets and desktops.' },
    { title: 'Clean, readable code', text: 'Reusable components that are easy to maintain.' },
    { title: 'Goal-focused design', text: "Every page built around the client's objective." },
  ],

  // CV / résumé. Put the file in /public (e.g. /public/cv.pdf) and
  // set cv.file to '/cv.pdf'. While null, the button is shown as
  // "coming soon" and nothing is downloaded.
  cv: {
    file: null,
    downloadName: 'Jasim-Ali-CV.pdf',
    format: 'PDF',
    updated: '', // optional, e.g. 'January 2027'
  },

  // Links. Add your GitHub/LinkedIn URLs when ready; '' hides them.
  links: {
    github: '',
    linkedin: '',
    email: 'webvyra87@gmail.com',
  },
}

// Initials derived from the name, used when no photo is set.
export const initials = profile.name
  .replace(/[[\]]/g, '')
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map(w => w[0].toUpperCase())
  .join('')
