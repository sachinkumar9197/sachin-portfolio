# Sachin Kumar — Full Stack Developer Portfolio

A modern, responsive developer portfolio built with **React.js**, **Vite**, **JavaScript**, **HTML5**, **CSS3**, and **Lucide React** icons.

## Features

- Dark & Light theme toggle (persisted in `localStorage`)
- Glassmorphism UI cards, gradient accents, and scroll-reveal animations
- Responsive navigation bar with active section tracking and mobile drawer menu
- Filterable Technical Skills section (Frontend, Backend, Database, Tools)
- Project showcase for **InterviewMate AI** and **SmartHire – AI Career & Job Portal** with custom UI previews and detail modals
- Education timeline, downloadable PDF resume + printable Resume Preview modal
- Contact section with copyable channels and client-side form validation
- Configured for zero-config deployment on Vercel (`vercel.json`)

## Updating Placeholders

Before deploying, update your personal contact links and project URLs in:

- `src/data/portfolioData.js` (`CONTACT_LINKS` and `PROJECTS[i].githubUrl` / `liveUrl`)
- `public/Sachin_Kumar_Resume_Template.pdf` (replace with your final PDF resume)

## Run Locally

```bash
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository (or install the Vercel CLI).
2. Import the repository in [Vercel](https://vercel.com) — Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
3. `vercel.json` is already included for SPA routing and security headers.
