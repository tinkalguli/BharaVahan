import { motion } from 'framer-motion'

const services = [
  {
    title: 'Self-drive rental',
    desc: 'Flexible daily and weekly rentals with transparent pricing and quick KYC.',
    icon: '🔑',
  },
  {
    title: 'Chauffeur driven',
    desc: 'Professional drivers for meetings, weddings, and comfortable city travel.',
    icon: '👔',
  },
  {
    title: 'Airport transfer',
    desc: 'On-time pickups and drops with flight tracking via your shared details.',
    icon: '✈️',
  },
  {
    title: 'Outstation trips',
    desc: 'Intercity travel with unlimited-km options on select packages.',
    icon: '🛣️',
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <h2 className="font-display text-3xl font-bold md:text-4xl">Services built for every trip</h2>
          <p className="mt-4 text-muted">
            From a single airport run to a full-week outstation plan — tell us your route and dates, and we&apos;ll match the right car.
          </p>
        </motion.div>

        <motion.ul
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {services.map((s) => (
            <motion.li
              key={s.title}
              variants={{
                hidden: { opacity: 0, y: 24, rotateX: 12 },
                show: { opacity: 1, y: 0, rotateX: 0 },
              }}
              className="glass-panel group p-6 transition-transform duration-300 hover:-translate-y-1 hover:glow-ring"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="text-3xl" role="img" aria-hidden>
                {s.icon}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}