# Vicky Kumar — Portfolio

A premium, dark-glassmorphism personal portfolio built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion. Designed to feel handcrafted rather than templated, and tuned for both recruiter scanning and technical review.

**Live sections:** Hero · About · Experience · Projects · Skills · Education · Achievements · Certifications · GitHub Stats · Coding Profiles · Contact

---

## 1. Getting started

Requires Node.js 18.18+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # eslint
```

---

## 2. Project structure

```
src/
  app/                 Next.js App Router entry points
    layout.tsx         Root layout, fonts, metadata, JSON-LD structured data
    page.tsx            Composes all sections in order
    globals.css         Tailwind layers, scrollbar, focus states, reduced-motion
    sitemap.ts          Dynamic sitemap.xml
    loading.tsx          Route-level loading state
    not-found.tsx        Custom 404
  components/
    layout/             Navbar, Footer, ScrollProgress, CustomCursor
    sections/            One component per page section
    ui/                  Reusable primitives (Button, GlassCard, Reveal, Section, GradientBlobs)
  data/
    profile.ts           SINGLE SOURCE OF TRUTH for all content — name, links, projects, skills, etc.
  hooks/                 useActiveSection, useMousePosition, useScrollProgress
  lib/utils.ts            cn() class-merging helper
  types/index.ts          Shared TypeScript types
public/                  favicon, apple-touch-icon, icon-192/512, og-image, robots.txt, site.webmanifest
```

**To update any content on the site** (name, bio, projects, links, skills, education, achievements, certifications), edit `src/data/profile.ts`. Every section reads from this file — nothing is hardcoded in the components.

---

## 3. Wiring up the contact form (EmailJS)

The contact form in `src/components/sections/Contact.tsx` is fully built (validation, loading, success/error states) but ships with placeholder EmailJS credentials so it doesn't send real email out of the box.

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Add an email service and a template with `from_name`, `from_email`, `message`, and `to_email` variables.
3. In `Contact.tsx`, replace:
   - `YOUR_EMAILJS_SERVICE_ID`
   - `YOUR_EMAILJS_TEMPLATE_ID`
   - `YOUR_EMAILJS_PUBLIC_KEY`

   with your real IDs. For production, move these into environment variables (`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, etc.) instead of committing them directly.

---

## 4. Before you deploy — checklist

- [ ] Replace the placeholder EmailJS credentials (see above), or the form will show a friendly error and fall back to `mailto:`.
- [ ] Update `SITE_URL` in `src/app/layout.tsx` and `src/app/sitemap.ts` to your real production domain once you have one.
- [ ] Swap `public/og-image.png` for a real 1200×630 social preview image if you want a custom one (a placeholder is included).
- [ ] Double check every link in `src/data/profile.ts` (LinkedIn, GitHub, LeetCode, GfG, CodeChef, resume) still resolves.
- [ ] If project repos have live demos, add the URL to that project's `demo` field in `profile.ts` — the "Live Demo" button only renders when this is set.

---

## 5. Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected). No extra build configuration is required.
4. Add any environment variables (e.g. EmailJS keys, if you moved them to `.env`).
5. Deploy. Vercel will give you a `*.vercel.app` URL; attach a custom domain under Project → Settings → Domains if you have one.

Every subsequent push to your default branch redeploys automatically.

---

## 6. Performance & quality notes

- Fonts (Inter, Space Grotesk, JetBrains Mono) are loaded via `next/font/google` — self-hosted, zero layout shift, no external font requests.
- Images use `next/image`-friendly formats (AVIF/WebP) where applicable; GitHub stat cards are lazy-loaded external SVGs by design (they're generated live by github-readme-stats, not static assets).
- `prefers-reduced-motion` is respected globally in `globals.css`.
- Keyboard navigation: every interactive element is a real `button`/`a`/form control with visible focus rings; a "Skip to content" link is included for screen-reader and keyboard users.
- SEO: full metadata, OpenGraph, Twitter cards, `sitemap.ts`, `robots.txt`, `site.webmanifest`, and JSON-LD `Person` structured data are already wired up in `layout.tsx`.

---

## 7. Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · EmailJS · Lucide Icons
