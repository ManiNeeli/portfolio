# Neeli Maniraj: portfolio (React + Vite)

React 18 and Vite. No other runtime dependencies.

## Run it
```
npm install
npm run dev        # live preview at http://localhost:5173
npm run build      # makes the dist/ folder to upload
npm run preview    # serve dist/ locally to check the build
```
Needs Node.js 18 or newer (https://nodejs.org).

Fonts (Unbounded, Hanken Grotesk, IBM Plex Mono, Noto Sans) are bundled with the site, so it works offline and makes no Google Fonts request.

## Deploy for free
- **Vercel:** push this folder to GitHub, import it on vercel.com. Vercel detects Vite by itself.
- **Netlify:** build command `npm run build`, publish folder `dist`. Or run the build and drag `dist` onto https://app.netlify.com/drop.
- **GitHub Pages:** run the build and publish the contents of `dist`.

## Before you deploy
1. **Contact form:** a static site cannot send email by itself. Make a free form at https://formspree.io (or https://web3forms.com) and paste its URL into `src/config.js`. Until then, the form shows the message as a draft to copy.
2. **Link preview address:** in `index.html`, set `og:url` to your real site address.
3. **Phone number:** it is only in the printed version (the `print-only` line in `src/components/Contact.jsx`). Change or remove it there.
4. **Project text:** read the "What I learned" lines in `src/data.js` and edit anything you would not say in an interview.

## Where to edit things
```
src/data.js                 all text, numbers, links and projects
                            (profile.display = the big name in the hero, profile.first = small line above it)
src/config.js               contact form address
src/styles.css              colours (top :root block) and layout
src/hooks.jsx               scroll reveal, 3D tilt, number count-up, scroll spy
src/components/Hero.jsx     name, intro, stack-layers panel, numbers strip
src/components/Projects.jsx project cards, tech filter, animated flows, voice demo
src/components/Sections.jsx learning, stack, DSA, education, about
src/components/Contact.jsx  contact details and form
```
To add a project, add one object to `projects` in `src/data.js`. The card, the filter chips and the flow diagram are generated from it.

## What is interactive
- Tilt toward mouse or finger on the hero panel, project cards, form and About facts.
- Extruded 3D name that leans with the pointer.
- Tech filter: tap a tool in the Stack section, or a chip above the projects, to dim projects that do not use it.
- Architecture boxes light up in order each time a project card scrolls into view (Replay button).
- YatraSaarthi voice-to-booking demo (English, Hindi, Telugu). It is an illustrative example, not live AI.
- Nav highlights the section you are reading.
- All motion turns off for visitors with "reduce motion" on, and for printing.
