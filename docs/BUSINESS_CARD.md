# BharaVahan business card (print)

Vertical card inspired by modern car-rental layouts, using BharaVahan purple branding.

## Files

| File | Purpose |
|------|---------|
| `public/brand/business-card-front.svg` | Front — logo, wordmark, Guwahati, car art |
| `public/brand/business-card-back.svg` | Back — phone, email, site, WhatsApp QR |
| `public/brand/whatsapp-qr.png` | QR image (embedded on back; works offline for print) |
| `public/brand/business-card-print.svg` | Both sides on one sheet for home/office printing |

## Size

**54 mm × 90 mm** (vertical). Matches common tall business-card templates.

## Print

1. Open `business-card-print.svg` in Chrome (or open front/back separately).
2. **Print → Save as PDF** or send to a print shop.
3. Set **scale 100%** (no “fit to page”).
4. Use **300 gsm** matte or silk card stock; ask the shop to match **54×90 mm** if they use standard 3.5×2" dies (you may need a custom vertical die).

## QR code

The back card uses `public/brand/whatsapp-qr.png` (same folder as the SVG). Replace that PNG if you change the link; keep it **square** and at least **500×500 px** for sharp print.

Target link: `https://wa.me/918638732673` (or your site URL — scan once before printing).

## Customize

Edit contact lines in `business-card-back.svg`. Keep `src/config/site.ts` in sync for the website.