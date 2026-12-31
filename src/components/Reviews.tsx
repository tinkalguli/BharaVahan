import { motion } from 'framer-motion'
import { siteConfig } from '../config/site'

/**
 * Sample highlights — replace with excerpts from real Google reviews after launch.
 * New reviews should only be submitted via Google Business (single source).
 */
const highlights = [
  {
    name: 'Priya S.',
    text: 'Smooth airport pickup and a spotless sedan. Booking on WhatsApp took two minutes.',
    when: 'Google review',
  },
  {
    name: 'Rahul M.',
    text: 'Used BharaVahan for an outstation weekend. Fair pricing and helpful driver.',
    when: 'Google review',
  },
  {
    name: 'Ananya K.',
    text: 'Self-drive Creta was perfect for our family trip. Will book again.',
    when: 'Google review',
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl font-bold md:text-4xl">Loved on Google</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            We use <strong className="font-semibold text-foreground">Google Business</strong> as our only review platform — that&apos;s where your feedback helps other travelers find us and improves our local search ranking.
          </p>
          <motion.a
            href={siteConfig.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-glass-border bg-midnight-elevated px-8 py-3.5 font-semibold text-foreground shadow-lg shadow-accent/10"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <GoogleG />
            Rate us on Google
          </motion.a>
        </motion.div>

        <motion.ul
          className="mt-14 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {highlights.map((r) => (
            <motion.li
              key={r.name}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className="glass-panel flex flex-col p-6"
            >
              <div className="flex gap-1 text-amber-warm" aria-hidden>
                {'★★★★★'}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">&ldquo;{r.text}&rdquo;</p>
              <p className="mt-4 text-sm font-semibold">{r.name}</p>
              <p className="text-xs text-subtle">{r.when}</p>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="mt-12 overflow-hidden rounded-2xl border border-glass-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="bg-midnight-elevated px-4 py-3 text-center text-sm text-subtle">
            Live reviews on Google Maps — verify your listing and update the embed URL in config.
          </p>
          <iframe
            title="BharaVahan on Google Maps"
            src={mapsEmbedUrl(siteConfig.googleMapsPlaceUrl)}
            className="h-[320px] w-full border-0 md:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  )
}

function mapsEmbedUrl(placeUrl: string): string {
  const fallback = encodeURIComponent('BharaVahan Car Rental Guwahati')
  if (placeUrl.includes('YOUR_GOOGLE') || !placeUrl.trim()) {
    return `https://maps.google.com/maps?q=${fallback}&output=embed`
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(placeUrl)}&output=embed`
}

function GoogleG() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}