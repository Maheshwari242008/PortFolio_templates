# Webora Studio — Templates Hub

A React + Vite marketplace for eight independently art-directed, responsive portfolio websites.

## Run locally

```bash
npm install
npm run templates
npm run dev
```

## Production build

```bash
npm run templates
npm run build
```

## Portfolio templates

The standalone websites live in `public/templates/<slug>/index.html`. Their downloadable archives live in `public/downloads/<slug>.zip`.

Run `npm run templates` whenever you update the generator at `scripts/build_templates.py`. It regenerates all eight HTML pages and their matching ZIP archives together.

Each portfolio is plain HTML, CSS and (where needed) JavaScript. Edit the sample name, biography, projects, education, skills and contact details in its `index.html`. The pages use Google Fonts with local system fallbacks and include mobile layouts and reduced-motion handling.

## Gallery

The React gallery provides category filtering, embedded live previews, external preview links and ZIP downloads. Update brand contact information in `src/data/site.js`.
