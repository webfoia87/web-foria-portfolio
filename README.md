# My Portfolio (React + Vite + Tailwind)
## Run
1. Install Node.js LTS from nodejs.org
2. `npm install` then `npm run dev` (open the printed URL)
3. `npm run build` creates the production build in `dist/`
## Customize
- Name, email, GitHub, LinkedIn, WhatsApp: search for `your-username`, `your@email.com`, `Your Name` in `src/`
- Projects: edit `src/data/projects.js` (titles, URLs, image paths). All Live Demo/GitHub links are placeholders.
- Screenshots: replace the files in `public/images/` (placeholders are .svg). Use real .png/.jpg and update the paths in `projects.js`.
- CV: put your file in `public/` and link it in `src/components/About.jsx`.
- Contact form: validates only. Connect Formspree/EmailJS in `Contact.jsx` (see comment in `submit`).
## Deploy
1. Create a GitHub repo, then `git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. On vercel.com choose Add New > Project, import the repo (Vite is auto-detected), click Deploy.
3. Paste the live URLs of your real projects into `projects.js`, commit and push; Vercel redeploys.
