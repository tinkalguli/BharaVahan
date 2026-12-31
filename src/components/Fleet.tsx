import { motion } from 'framer-motion'

const fleet = [
  {
    name: 'Hatchback',
    example: 'Swift / i20',
    seats: '4+1',
    tag: 'City & budget',
    gradient: 'from-violet-900/45 to-midnight',
  },
  {
    name: 'Sedan',
    example: 'City / Ciaz',
    seats: '4+1',
    tag: 'Comfort rides',
    gradient: 'from-purple-900/40 to-midnight',
  },
  {
    name: 'SUV',
    example: 'Creta / XUV',
    seats: '6+1',
    tag: 'Family & outstation',
    gradient: 'from-amber-900/30 to-midnight',
  },
  {
    name: 'Premium',
    example: 'Innova / Fortuner',
    seats: '6–7',
    tag: 'Chauffeur favorite',
    gradient: 'from-violet-950/50 to-midnight',
  },
]

export function Fleet() {
  return (
    <section id="fleet" className="relative py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-accent/5 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Our fleet</h2>
            <p className="mt-4 max-w-xl text-muted">
              Well-serviced, sanitized vehicles. Exact model subject to availability — we&apos;ll confirm on WhatsApp.
            </p>
          </div>
          <a href="#inquiry" className="text-sm font-semibold text-accent hover:underline">
            Check availability →
          </a>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {fleet.map((car, i) => (
            <motion.article
              key={car.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-2xl border border-glass-border bg-linear-to-br ${car.gradient} p-8`}
            >
              <motion.div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, delay: i * 0.5 }}
              />
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">{car.tag}</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{car.name}</h3>
              <p className="mt-1 text-muted">{car.example}</p>
              <p className="mt-6 inline-flex rounded-full border border-glass-border bg-glass px-3 py-1 text-sm">
                {car.seats} seats
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}