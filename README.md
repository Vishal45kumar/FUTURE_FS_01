# Vishal Kumar — Portfolio

A modern and responsive portfolio website showcasing my projects, technical skills, achievements, and professional journey as a Computer Science student and aspiring Software Developer. Built to provide an overview of my work in Full Stack Web Development, Data Structures & Algorithms and Machine Learning

## Stack

- **React 19 + Vite** — fast dev server, instant HMR
- **Tailwind CSS v4** — utility classes for all styling, wired in via the
  official `@tailwindcss/vite` plugin (no `tailwind.config.js` or
  `postcss.config.js` needed — v4 configures itself through CSS)
- **lucide-react** — general icon set
- **react-icons** — used specifically for the GitHub/LinkedIn brand icons
  (lucide dropped brand icons after v1.0)

## Folder structure

```
portfolio/
├── index.html              # SEO meta tags, OpenGraph, JSON-LD structured data
├── vite.config.js           # Includes the @tailwindcss/vite plugin
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # Composes all sections + nav
│   ├── index.css              # @import "tailwindcss" + @theme design tokens
│   ├── data/
│   │   └── profile.js         # ALL resume content lives here — edit this file
│   │                           # to update text anywhere on the site
│   ├── components/
│   │   ├── Navbar.jsx               # Sticky top nav, mobile menu
│   │   ├── ProcessRail.jsx          # Left-edge section tracker (desktop only)
│   │   ├── InferenceVisual.jsx      # Animated SVG hero centerpiece
│   │   └── Footer.jsx
│   └── sections/
│       ├── Hero.jsx           # 01 — name, summary, CTA, visual
│       ├── Stack.jsx          # 02 — skills grouped by category
│       ├── Projects.jsx       # 03 — 3 projects from resume
│       ├── Achievements.jsx   # 04 — achievements, education, certs, clubs
│       └── Contact.jsx        # 05 — contact form + direct details
```

## Running locally

```bash
npm install
npm run dev       # starts dev server, usually at http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```