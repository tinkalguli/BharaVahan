# Google Maps & review links (simple steps)

Use the same Google account that owns the business (**support@bharavahan.com** / Bhara Vahan).

## 1. Create or claim your business

1. Open **[Google Business Profile](https://business.google.com)** (or search “Google Business Profile”).
2. Add business **BharaVahan Car Rental** (or **Bhara Vahan** — match your site name everywhere).
3. Set **Guwahati, Assam**, phone **+91 86387 32673**, website **https://bharavahan.com** (when live).
4. Complete **verification** (postcard, phone, or email — Google will prompt you).

## 2. Get the Maps place link (`googleMapsPlaceUrl`)

1. In Business Profile, open your listing on **Google Maps** (View on Maps / “See your profile on Search and Maps”).
2. In the browser, copy the URL from the address bar. It often looks like:
   - `https://maps.app.goo.gl/xxxxx` **or**
   - `https://www.google.com/maps/place/BharaVahan/...`
3. Paste into **`src/config/site.ts`** → `googleMapsPlaceUrl`.

**Test:** Open the link in an incognito window — it should show your business (or “opening soon” until verified).

## 3. Get the “Write a review” link (`googleReviewUrl`)

1. In **[Google Business Profile](https://business.google.com)** → your location.
2. Go to **Get more reviews** / **Ask for reviews** (wording varies).
3. Google gives a **short review link** (sometimes `https://g.page/r/XXXXX/review`).
4. Paste into **`src/config/site.ts`** → `googleReviewUrl`.

That link is what the site’s **“Rate us on Google”** button uses.

## 4. Optional — live map on the website

The Reviews section embeds your Maps listing. After `googleMapsPlaceUrl` is set, the map iframe on the site should show your place (may be empty until the listing is verified).

## 5. Keep details matching everywhere

Same on: website footer, Business Profile, WhatsApp, business card:

- Name: BharaVahan  
- Phone: +91 86387 32673  
- Email: support@bharavahan.com  
- City: Guwahati  

See also [GOOGLE_BUSINESS_REVIEWS.md](./GOOGLE_BUSINESS_REVIEWS.md).