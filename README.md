# Buniyaad (बुनियाद) — Bilingual Home Construction Web Platform

A fast, mobile-first, bilingual (**English & हिंदी**) web platform for homeowners, contractors, and project teams — built with **Astro 5, React 19, TypeScript (strict), Vitest, and a Sanity-ready CMS layer**.

> **Portfolio Showcase:** Buniyaad is an original demo brand built to showcase real-world web engineering skills for modern construction-tech teams. All cost figures, project records, and guides are illustrative.

## Key Features

- **Real Bilingual Routes (EN / हिं):** Static localized pages (`/` and `/hi/`, `/estimate` and `/hi/estimate`, `/blog` and `/hi/blog`, `/contact` and `/hi/contact`, `/projects` and `/hi/projects`) with Devanagari typography (`Noto Sans Devanagari`), `hreflang="en-IN"` / `hreflang="hi-IN"`, and automated key-parity tests.
- **Speed, SEO & Accessibility:**
  - Zero-JS static HTML for marketing and guide pages; React islands hydrate only on interactive views.
  - Complete `<SEOHead />` component with canonical URLs, Open Graph, Twitter cards, and **JSON-LD structured data** (`HomeAndConstructionBusiness`, `BlogPosting`, `BreadcrumbList`, `FAQPage`).
  - Auto-generated `sitemap-index.xml` via `@astrojs/sitemap` + `public/robots.txt`.
  - Skip link, semantic landmarks, `aria-invalid`/`aria-describedby` form errors, `prefers-reduced-motion`, 44px+ touch targets tuned for budget Android phones (320px+).
- **Interactive INR Cost Estimator (`/estimate`):** City tier, built-up area slider + numeric input, floors, finish packages (Standard / Premium / Luxury), add-ons, Indian currency formatting (`₹` lakh/crore), 5% contingency, stage-wise payment schedule, and an inline BOQ lead capture form.
- **4 Lead Capture Forms:** Cost Estimate BOQ, Callback, Contact Inquiry, and Careers — all with TypeScript validation, Indian mobile normalization (`+91`), spam honeypot field, and bilingual errors. Supports live POST webhooks via `PUBLIC_LEAD_ENDPOINT` or falls back to `localStorage` so reviewers can inspect submitted leads in `/projects` → **Lead Inbox**.
- **Sanity-Ready Blog Layer (`/blog`):** Typed GROQ queries and fetch client in `src/lib/sanity.ts` plus a matching Studio schema in `sanity/schemas/post.ts`. Falls back cleanly to typed local seed data when `PUBLIC_SANITY_PROJECT_ID` is not set.
- **Client & Team Portal Preview (`/projects`):** Interactive milestone tracker with checklist details and toggleable homeowner sign-off (persisted locally), plus a Lead Inbox displaying all form submissions. Contracts live under `src/lib/` so they can also power an Angular or backend service.
- **Automated Tests & CI/CD:** Vitest unit tests covering cost math, Indian currency formatting, form validation, spam protection, and EN↔HI translation parity, plus GitHub Actions workflows for CI verification and GitHub Pages deployment.

## Project Structure

```text
buniyaad/
├── .github/workflows/
│   ├── ci.yml                 # Test, typecheck, and build on push/PR
│   └── deploy.yml             # Auto-deploy static site to GitHub Pages
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── sanity/schemas/post.ts     # Sanity Studio bilingual blog schema
├── src/
│   ├── components/
│   │   ├── pages/             # Shared EN/HI page views
│   │   ├── CostEstimator.tsx  # Interactive INR calculator (React island)
│   │   ├── LeadForms.tsx      # Callback / Contact / Careers tabs
│   │   ├── ProjectPortal.tsx  # Milestone tracker + Lead Inbox
│   │   ├── SEOHead.astro      # Canonical, hreflang, OG, JSON-LD
│   │   ├── Header.astro       # Sticky header, mobile drawer, EN/हिं switch
│   │   ├── Footer.astro
│   │   ├── BlueprintVisual.astro
│   │   └── PostIllustration.astro
│   ├── data/                  # Seed blog posts & milestone records
│   ├── i18n/                  # Typed EN & HI translation dictionaries
│   ├── layouts/Layout.astro
│   ├── lib/
│   │   ├── estimator.ts       # Pure pricing & INR formatting logic
│   │   ├── validation.ts      # Pure form validation & lead submitter
│   │   ├── sanity.ts          # GROQ queries + Sanity CDN client + fallback
│   │   └── url.ts             # Base-path & locale URL helpers
│   ├── pages/                 # English (/) and Hindi (/hi/) routes
│   └── styles/global.css      # Mobile-first CSS design system
└── tests/                     # Vitest suites (estimator, validation, i18n)
```

## Getting Started

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests
npm run check    # Run Astro + TypeScript strict checks
npm run build    # Build static site into dist/
```

## Connecting Live Services (Optional)

Copy `.env.example` to `.env`:

- `PUBLIC_SANITY_PROJECT_ID` / `PUBLIC_SANITY_DATASET` — pull live guides from Sanity CMS using `ALL_POSTS_QUERY`.
- `PUBLIC_LEAD_ENDPOINT` — POST validated lead payloads (JSON) to your backend, Formspree, or Zapier webhook.
- `SITE_URL` / `BASE_PATH` — configure canonical URLs, `hreflang`, and sitemap base path (automatically set by `.github/workflows/deploy.yml`).

## Deploying Live

### GitHub Pages (Zero Cost)
1. Push this repository to GitHub (e.g., `github.com/<user>/buniyaad`).
2. In repo **Settings → Pages → Source**, select **GitHub Actions**.
3. Pushing to `main` automatically runs tests, typechecks, builds with `BASE_PATH=/buniyaad/`, and deploys live.

### Vercel / Netlify
Connect the repo with build command `npm run build`, output directory `dist`, and `BASE_PATH=/`.
