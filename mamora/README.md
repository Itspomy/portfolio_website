# Mamora — Digital Marketing Agency Website

A premium, modern, responsive, and production-ready website for the digital
marketing agency **Mamora** — _Your Dedicated Growth Partner_.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + React Icons**.

## Pages

Home · About · Services · Portfolio (+ case studies) · Pricing · Blog (+ posts) ·
Contact · FAQ · Privacy Policy · Terms & Conditions.

## Features

- Fully responsive, mobile-first layout
- Dark mode toggle (no flash of unstyled theme, respects system preference)
- Sticky navigation with active states and animated mobile menu
- Animated hero + scroll-reveal animations (Framer Motion)
- Loading animation on first paint
- Smooth scrolling and back-to-top button
- Filterable portfolio gallery + searchable blog with categories
- Accessible contact form with client-side validation
- Image lazy loading via `next/image`
- SEO: per-page metadata, Open Graph/Twitter tags, `sitemap.xml`, `robots.txt`
- Accessibility: semantic landmarks, skip-to-content link, visible focus states,
  `prefers-reduced-motion` support, ARIA attributes

## Getting started

Requires **Node.js 20.9+**.

```bash
# from the repository root
cd mamora

# install dependencies
npm install

# start the dev server (http://localhost:3000)
npm run dev

# production build + start
npm run build
npm run start

# lint
npm run lint
```

## Project structure

```
mamora/
├── public/                 # Static assets & generated placeholder images
├── scripts/                # Placeholder image generator
└── src/
    ├── app/                # Routes (App Router), layout, sitemap, robots
    ├── components/
    │   ├── common/         # Cards, PageHeader, BackToTop, PageLoader, …
    │   ├── layout/         # Navbar, Footer
    │   ├── sections/       # Page sections (Hero, ContactForm, galleries, …)
    │   ├── theme/          # ThemeProvider + ThemeToggle (dark mode)
    │   └── ui/             # Reusable primitives (Button, Container, …)
    ├── data/               # Content: services, portfolio, blog, pricing, …
    ├── hooks/              # Custom React hooks
    └── lib/                # Site config & utilities
```

## Customization

- **Content** lives in `src/data/*` — edit services, projects, posts, pricing, FAQs.
- **Brand tokens** (colors, fonts, shadows) are defined in `src/app/globals.css`.
- **Site details** (name, contact, nav, socials) are in `src/lib/site.ts`.
- **Placeholder images** can be regenerated with `node scripts/generate-placeholders.mjs`.
