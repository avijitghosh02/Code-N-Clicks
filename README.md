# CodeNClicks IT Solutions

Production web application and admin CMS for **CodeNClicks IT Solutions** ([codenclicksit.in](https://codenclicksit.in)), built with Next.js App Router, Prisma (MySQL), and deployed on Vercel.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS, Radix UI, Framer Motion, Lenis
- **Database & Auth:** MySQL via Prisma ORM, NextAuth.js (JWT credentials auth)
- **CMS & Media:** TipTap rich-text/block editor, Cloudinary image uploads
- **Integrations:** Nodemailer (SMTP lead alerts), Google Analytics Data API (GA4), Google Search Console API, PageSpeed Insights

---

## Project Structure

```text
├── prisma/
│   └── schema.prisma              # MySQL schema (AdminUser, BlogPost, ContactLead, Analytics)
├── public/                        # Static assets & uploaded blog media
├── scripts/
│   └── generate-approved-routes.mjs  # Generates route allowlist from 40urls.txt before build
├── src/
│   ├── app/                       # App Router pages, SEO routes (sitemap.ts, robots.ts), & APIs
│   │   ├── admin/                 # Protected admin dashboard (blogs, leads, users, analytics)
│   │   └── api/                   # REST endpoints (auth, blogs, contact, upload, analytics, admin)
│   ├── components/                # UI primitives, layout, blog builder, SaaS & shared sections
│   ├── data/                      # Static data for services, industries, case studies, reviews, tech
│   ├── lib/                       # Prisma client, NextAuth config, SEO JSON-LD helpers, allowlist
│   └── middleware.ts              # Auth protection (/admin) & 410 Gone URL allowlist enforcement
├── 40urls.txt                     # Canonical list of approved public URLs to index
├── next.config.mjs                # Image remotePatterns & security headers
└── vercel.json                    # Vercel Next.js framework configuration
```

---

## Approved URL Indexing (`40urls.txt`)

Public indexing and routing are strictly governed by [`40urls.txt`](40urls.txt):

1. Every `npm run build` automatically executes [`scripts/generate-approved-routes.mjs`](scripts/generate-approved-routes.mjs) before `next build`.
2. The script parses `40urls.txt` and generates [`src/lib/approved-routes.generated.ts`](src/lib/approved-routes.generated.ts).
3. [`src/middleware.ts`](src/middleware.ts) uses that generated allowlist to:
   - Allow approved public URLs, `/admin/*`, `/api/*`, `/_next/*`, and static assets.
   - Return `410 Gone` for `/locations/*` and any unapproved public route.
4. [`src/app/sitemap.ts`](src/app/sitemap.ts), [`src/app/pricing/page.tsx`](src/app/pricing/page.tsx), and [`src/app/services/[slug]/page.tsx`](src/app/services/[slug]/page.tsx) consume the same allowlist for `/sitemap.xml` and static route generation.

> **Note:** `scripts/generate-approved-routes.mjs` enforces `codenclicksit.in` URLs with no query strings/hashes and validates the expected count (40 unique paths). Update both `40urls.txt` and the count check if the approved URL count changes.

---

## Getting Started

### Prerequisites

- Node.js 20+ and npm (`.npmrc` sets `legacy-peer-deps=true`)
- A MySQL database instance

### Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client and sync schema to your database
npx prisma generate
npx prisma db push

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The admin portal is available at `/admin/login`.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Regenerate `approved-routes.generated.ts` from `40urls.txt` and run `next build` |
| `npm start` | Start the production server |
| `npm run lint` | Run Next.js linter |

---

## Environment Variables

Configure these in `.env` (local) and in **Vercel Project Settings → Environment Variables** (production):

| Variable | Required For | Notes |
| :--- | :--- | :--- |
| `DATABASE_URL` | Prisma / MySQL | MySQL connection string |
| `NEXTAUTH_SECRET` | NextAuth | Random secret for JWT signing |
| `NEXTAUTH_URL` | NextAuth | Canonical origin (e.g. `https://codenclicksit.in`) |
| `SMTP_HOST` | Contact form emails | Defaults to `smtp.hostinger.com` |
| `SMTP_PORT` | Contact form emails | Defaults to `465` (SSL) |
| `SMTP_USER` | Contact form emails | Sender/recipient SMTP email address |
| `SMTP_PASS` | Contact form emails | SMTP password (email sending is skipped if unset) |
| `CLOUDINARY_CLOUD_NAME` | Admin media uploads | Required for `/api/upload` |
| `CLOUDINARY_API_KEY` | Admin media uploads | Required for `/api/upload` |
| `CLOUDINARY_API_SECRET` | Admin media uploads | Required for `/api/upload` |
| `GA4_PROPERTY_ID` | Admin GA4 dashboard | Numeric Google Analytics 4 property ID |
| `GSC_SITE_URL` | Admin GSC dashboard | Verified Search Console property URL |
| `GOOGLE_CLIENT_EMAIL` | Admin GA4 & GSC APIs | Google service account email |
| `GOOGLE_PRIVATE_KEY` | Admin GA4 & GSC APIs | Service account private key (preserve `\n` escapes) |

---

## Deployment (Vercel)

- **Framework Preset:** Next.js ([`vercel.json`](vercel.json))
- **Build Command:** `npm run build` (runs route allowlist generation + `next build`)
- **Database:** Run `npx prisma db push` (or migrations) against the production MySQL database whenever [`prisma/schema.prisma`](prisma/schema.prisma) changes.
- **Image Domains:** Remote images are restricted in [`next.config.mjs`](next.config.mjs) (`images.unsplash.com`, `res.cloudinary.com`, `codenclicksit.in`).
