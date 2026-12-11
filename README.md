# Luis Carlos — portfolio

Source code of [luisworks.dev](https://luisworks.dev): my personal portfolio. Backend, apps and websites, from Murcia, Spain.

![Home page of luisworks.dev](docs/home.png)

## What's inside

- **Home** with draggable 3D objects (Three.js), smooth scrolling (Lenis) and scroll animations (GSAP).
- **Work**, **Bio** and **Contact** pages, plus a page for each project.
- Spanish and English versions of every page (`/es/…`, `/en/…`).
- Responsive layout with a full-screen menu on phones.
- Contact form protected with Cloudflare Turnstile and sent from a Cloudflare Worker.

## Stack

- [Astro](https://astro.build) for the pages (`src/views`, `src/pages`).
- Plain JavaScript and CSS for the interactive parts (`public/js`, `public/css`).
- Three.js, GSAP and Lenis.
- Cloudflare Workers for hosting and the contact form (`worker/`, `wrangler.jsonc`).

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static build in dist/
npm run format   # Prettier on the whole project
```

## Project layout

```
src/
  views/     page templates (Home, Trabajo, Trayectoria, Contacto, Proyecto, Legal)
  pages/     routes for each language
  i18n/      Spanish and English texts
  data/      projects, experience and education
public/
  js/        3D objects, menu, page chrome and loader
  css/       shared styles for inner pages and the mobile menu
worker/      Cloudflare Worker (contact form)
docs/        task queue, product notes and screenshots
```

## Deploy

Every push to `main` is built and deployed with Cloudflare Workers. Releases are tagged (`v1.3.1`, …).
