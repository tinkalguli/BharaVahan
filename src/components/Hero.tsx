import { motion } from 'framer-motion'
import { whatsappLink } from '../config/site'
import { HeroWheelBackdrop } from './HeroWheelBackdrop'
import { StatCard } from './StatCard'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <HeroWheelBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Car rental · Guwahati
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
            Drive the journey.
            <br />
            <span className="text-gradient">We handle the wheels.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted">
            BharaVahan delivers clean, well-maintained cars for self-drive and chauffeur trips —
            airport pickups, city days, and outstation getaways. Book in seconds on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href="#inquiry"
              className="glow-ring rounded-full bg-accent px-8 py-3.5 font-semibold text-on-accent"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Request a quote
            </motion.a>
            <motion.a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-glass-border bg-glass px-8 py-3.5 font-semibold text-foreground backdrop-blur-sm"
              whileHover={{ scale: 1.04, borderColor: 'rgb(167 139 250 / 0.55)' }}
              whileTap={{ scale: 0.97 }}
            >
              WhatsApp us
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:gap-5 md:px-6">
        {[
          { v: '24/7', l: 'WhatsApp support' },
          { v: '50+', l: 'Trips monthly' },
          { v: '15+', l: 'Vehicles in fleet' },
          { v: '4.9★', l: 'On Google (target)' },
        ].map((stat, i) => (
          <StatCard key={stat.l} value={stat.v} label={stat.l} index={i} />
        ))}
      </div>
    </section>
  )
}