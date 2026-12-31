import { motion } from 'framer-motion'

const steps = [
  { n: '01', title: 'Send inquiry or WhatsApp', body: 'Share dates, pickup location, and car type.' },
  { n: '02', title: 'Get quote & confirm', body: 'We reply with fare, documents needed, and payment options.' },
  { n: '03', title: 'Pickup or delivery', body: 'Car delivered to your door or ready at the airport.' },
  { n: '04', title: 'Drive & return', body: 'Enjoy the trip — return on time or extend via WhatsApp.' },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="font-display text-3xl font-bold md:text-4xl">How it works</h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.n}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <span className="absolute left-8 top-10 hidden h-px w-full bg-linear-to-r from-accent/50 to-transparent md:block" />
              )}
              <span className="font-display text-4xl font-extrabold text-foreground/10">{step.n}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}