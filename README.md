# BharaVahan — Car Rental Website

Modern, animation-rich static website for **BharaVahan** car rental. No backend — WhatsApp for chat, Google Forms for inquiries, Google Business for reviews.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Before launch

Copy **`.env.example`** → **`.env`** and edit integration values (restart dev server after changes):

| Variable | Purpose |
|----------|---------|
| `VITE_GOOGLE_FORM_ID` | Google Form ID from the published link |
| `VITE_GOOGLE_FORM_ENTRY_*` | Eight `entry.` field IDs (see docs) |
| `VITE_GOOGLE_MAPS_PLACE_URL` | Maps listing URL (after Business Profile verify) |
| `VITE_GOOGLE_REVIEW_URL` | “Write a review” link from Google Business |

Edit **`src/config/site.ts`** for phone, email, address, site URL (`url`), and WhatsApp.

| Setting | Purpose |
|---------|---------|
| `whatsappNumber` | E.164 without `+` |
| `phoneDisplay`, `email`, `address` | NAP consistency with Google Business |
| `url` | Live domain (also update `public/sitemap.xml`, `public/robots.txt`, `index.html` canonical) |

Guides:

- [docs/GOOGLE_FORM_LAZY.md](docs/GOOGLE_FORM_LAZY.md) — fastest setup (Apps Script)
- [docs/GOOGLE_FORM_SETUP.md](docs/GOOGLE_FORM_SETUP.md) — manual setup
- [docs/GOOGLE_MAPS_AND_REVIEWS.md](docs/GOOGLE_MAPS_AND_REVIEWS.md) — get Maps + review URLs
- [docs/GOOGLE_BUSINESS_REVIEWS.md](docs/GOOGLE_BUSINESS_REVIEWS.md)
- [PLAN.md](PLAN.md)

## Build & deploy

```bash
npm run build
npm run preview
```

Upload the `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

## Brand assets

- **`src/components/SteeringWheelArt.tsx`** — canonical steering-wheel SVG (header logo + hero watermark)
- `src/components/LogoMark.tsx` · `src/components/Logo.tsx` — logo in the app
- `public/brand/logo-full.svg` · `public/brand/logo-mark.svg` · `public/favicon.svg` · `public/og-image.svg` — static exports for sharing / PWA
- `public/brand/business-card-front.svg` · `business-card-back.svg` · `business-card-print.svg` — print business card ([docs/BUSINESS_CARD.md](docs/BUSINESS_CARD.md))

## Stack

Vite · React · TypeScript · Tailwind CSS · Framer Motion

## Reviews strategy (summary)

Collect new reviews **only on Google Business**. The site highlights testimonials and links to Google — no separate on-site review form. See `docs/GOOGLE_BUSINESS_REVIEWS.md`.