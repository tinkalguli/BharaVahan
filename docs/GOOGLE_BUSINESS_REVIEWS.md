# Reviews: one source for ranking

## Recommendation

Use **Google Business Profile (Google Maps)** as the **only** place where new customer reviews are collected.

### Why

- **Local SEO**: Google Maps / local pack rankings weigh review count, rating, and recency heavily for "car rental near me" queries.
- **Trust**: One public profile avoids conflicting ratings between website and Maps.
- **Schema**: Do not add fake `aggregateRating` JSON-LD until you can reflect real Google data.

### What the website does

1. **Reviews section** — Short highlights you update from real Google reviews (with customer permission).
2. **Primary CTA** — "Rate us on Google" → `googleReviewUrl` in `src/config/site.ts`.
3. **Embedded map** — Optional iframe of your verified listing so visitors see live Google reviews on Maps.

### Setup checklist

1. [Create/claim your business](https://business.google.com) as **BharaVahan Car Rental**.
2. Match **name, address, phone (NAP)** with `src/config/site.ts`.
3. Add photos, services, and hours.
4. After verification, open **Ask for reviews** → copy the review link into `googleReviewUrl`.
5. Copy the Maps place URL into `googleMapsPlaceUrl`.
6. In [Google Search Console](https://search.google.com/search-console), add your website and submit `sitemap.xml`.

### Optional later

- Google Places API to pull live review snippets (requires billing-enabled GCP project).
- SMS/WhatsApp template after a completed rental: link to the Google review URL only.

### What we intentionally did not add

- A separate on-site star-rating form (would split review signals and add moderation work without helping Maps rank).