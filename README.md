# Neeli Maniraj: portfolio (Vite, plain JavaScript)

```
npm install
npm run dev       # http://localhost:5173
npm run build     # makes dist/ to upload
npm run preview   # check the build locally
```
Needs Node.js 18 or newer. Deploy: push to GitHub and import on vercel.com (it detects Vite), or drag `dist` onto https://app.netlify.com/drop.

## Where to edit
- `index.html`: page text, name, About, contact details, links, meta tags (set `og:url` to your real address).
- `src/main.js`: project data (`projects` array near the top), learning rows, stack, certificates, and the bug-tracker simulation.
- `src/styles.css`: colours and fonts are the tokens at the top (`:root`), with a dark-theme block below.

## Check before you deploy
1. The AI Bug Tracker repo link in `src/main.js` (`https://github.com/ManiNeeli/bug-tracker`) was a guess. Fix it if your repo has another name.
2. Read the "What I learned" lines and the About text. Remove anything you would not say in an interview.
3. The project demos (console, bug simulation, YatraSaarthi voice example) are illustrations, not live AI. The page says so.
4. Fonts load from Google Fonts. Everything else is bundled.

## Resume
The downloadable PDF is `public/Neeli_Maniraj_Resume.pdf`. To update it, replace that file and keep the same name. The buttons in the header, top section and contact section all point to it.
