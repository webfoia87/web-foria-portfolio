# My Portfolio (React + Vite + Tailwind)
## Run
1. Install Node.js LTS from nodejs.org
2. `npm install` then `npm run dev` (open the printed URL)
3. `npm run build` creates the production build in `dist/`
## Customize
- **Personal info:** edit `src/data/profile.js`. Your name, logo text, role, tagline, About text, highlights, photo, CV and links are all there, and the navbar, hero, About, contact links and footer read from it. Values in `[brackets]` are placeholders.
- Profile photo: add an image to `public/images/` and set `photo` in `profile.js` (until you do, your initials are shown).
- WhatsApp number: edit `src/components/Contact.jsx`.
- Projects: edit `src/data/projects.js` (titles, URLs, image paths). All Live Demo/GitHub links are placeholders.
- Screenshots: replace the files in `public/images/` (placeholders are .svg). Use real .png/.jpg and update the paths in `projects.js`.
- CV: put your file in `public/` (e.g. `public/cv.pdf`) and set `cv.file: '/cv.pdf'` in `profile.js`. Until then the button reads "CV coming soon".
- Contact form: validates only. Connect Formspree/EmailJS in `Contact.jsx` (see comment in `submit`).
## Deploy
1. Create a GitHub repo, then `git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. On vercel.com choose Add New > Project, import the repo (Vite is auto-detected), click Deploy.
3. Paste the live URLs of your real projects into `projects.js`, commit and push; Vercel redeploys.
