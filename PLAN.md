# BharaVahan — Project Plan

## Goals
- Modern, animated, 3D-styled marketing site for a car rental business (frontend only).
- Primary contact: WhatsApp click-to-chat.
- Inquiries: branded UI that submits to **Google Forms** (no backend).
- **One review source for ranking**: **Google Business Profile** (reviews left there feed Maps/local pack and trust signals; the site drives traffic there and does not duplicate fake ratings).

## Architecture
| Layer | Choice |
|-------|--------|
| Build | Vite + React + TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Framer Motion |
| 3D | React Three Fiber + Drei (hero scene) |
| Hosting | Static (Vercel, Netlify, GitHub Pages, or any CDN) |

## Site structure (single page)
1. **Header** — Logo, nav, WhatsApp CTA
2. **Hero** — 3D car/road scene, headline, dual CTAs (Book / WhatsApp)
3. **Trust strip** — Stats (experience, fleet, cities)
4. **Services** — Self-drive, chauffeur, airport, outstation
5. **Fleet** — Card grid with glassmorphism
6. **How it works** — 4 steps
7. **Inquiry form** — Custom fields → Google Form via hidden iframe POST
8. **Reviews** — Explain Google as sole review channel; embed Google Maps place (optional); prominent “Review us on Google” button
9. **FAQ** — Local SEO + user questions
10. **Footer** — Contact, hours, legal, social placeholders

## Brand
- **Name**: BharaVahan (भारवाहन — “vehicle that carries”)
- **Logo**: Custom SVG (wheel + road + wordmark), favicon + OG image generated from same palette
- **Palette**: Deep midnight blue, electric cyan accent, warm amber highlight (premium + motion)

## Integrations (edit `src/config/site.ts`)
- `whatsappNumber` — E.164 without `+` (e.g. `919876543210`)
- `googleForm` — Form ID + field `entry` IDs (see `docs/GOOGLE_FORM_SETUP.md`)
- `googleMapsPlaceUrl` — Business listing / review link
- `googleReviewUrl` — Direct “write a review” URL from Google Business

## SEO checklist (implemented)
- Semantic HTML, one H1, logical headings
- Title, description, keywords, canonical, Open Graph, Twitter cards
- `robots.txt`, `sitemap.xml`
- JSON-LD: `CarRental` + `LocalBusiness`, `FAQPage`, `WebSite` with `SearchAction` placeholder
- Performance: lazy 3D, reduced motion respect, compressed assets
- `manifest.webmanifest` for PWA basics

## Reviews strategy (recommended)
**Use Google Business Profile as the only place customers leave new reviews.**

Why:
- Local pack and Maps ranking depend heavily on Google review velocity and rating.
- A second on-site “review form” splits signals and can look spammy to Google if duplicated in schema.

On the website:
- Show **3–6 curated highlights** (manual updates from real Google reviews you copy with permission) OR an embedded **Google Maps** iframe of your listing (reviews visible there).
- Single CTA: **“Rate us on Google”** → `googleReviewUrl`.
- No fake `aggregateRating` in schema until you have real aggregated data from Google.

Optional later: Google Places API or review widget (needs API key / third-party).

## Deliverables
- Complete runnable repo (`npm install && npm run dev`)
- Documentation: README, Google Form setup, deployment, GMB checklist
- Logo assets in `public/brand/`

## Post-launch (your tasks)
1. Create Google Business Profile → verify → set `googleReviewUrl` / Maps URL in config.
2. Create Google Form → map fields → update `site.ts`.
3. Set real WhatsApp number.
4. Deploy static build and submit sitemap in Google Search Console.