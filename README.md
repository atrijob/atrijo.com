# atrijo.com

Personal site — resume, photography, blog. Built with Astro + Sanity, deployed on Vercel.

## Local dev

```bash
npm install
npm run dev          # http://localhost:4321
```

For the blog (Sanity Studio):

```bash
cd sanity
npm install
npm run dev          # http://localhost:3333
```

## Drop in your assets

- **Resume** — place `resume.pdf` in `public/resume/`
- **Photography** — drop `.jpg`, `.jpeg`, `.png`, or `.webp` files into `public/photography/`. They appear on `/photography` automatically.

## Environment

Copy `.env.example` to `.env` and fill in your Sanity project ID. Get it from https://sanity.io/manage after `npm create sanity@latest` (run inside `sanity/`).

## Deploy (Vercel)

1. Push the repo to GitHub
2. Import the project on Vercel — it auto-detects Astro
3. Set env vars: `SANITY_PROJECT_ID`, `SANITY_DATASET=production`
4. Add custom domain `atrijo.com` (and `www.atrijo.com`) in Project Settings → Domains
5. Update DNS at your registrar with the records Vercel shows

## Structure

```
src/
  layouts/   — page shell
  components/— Nav, Footer, PhotoGrid, etc.
  pages/     — routes (Astro file-based routing)
  lib/       — Sanity client, photo loader
  styles/    — global CSS
public/
  resume/    — resume.pdf goes here
  photography/ — drop photos here
sanity/      — Sanity Studio (separate package)
```
