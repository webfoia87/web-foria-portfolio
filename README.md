# Jasim Ali.dev (React + Vite + Tailwind)
## Run
`npm install`, then `npm run dev`. Production build: `npm run build` (output in `dist/`).
## Personal details
Edit `src/data/site.js`: add real `github`, `linkedin` and `cv` URLs and their buttons appear automatically (empty = hidden).
## Photo and screenshots
Add your photo as `public/images/profile.jpg` (square, 800x800+). Replace the project SVG placeholders in `public/images/` and update paths in `src/data/projects.js`. Add real `live` and `github` URLs there too.
## Contact form
Netlify: deploy on Netlify, Forms works automatically (hidden form in `index.html`). Vercel or other hosts: create a Formspree form and set `VITE_FORM_ENDPOINT` to its URL.
