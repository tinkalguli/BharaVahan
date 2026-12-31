import { motion } from 'framer-motion'
import { useState } from 'react'
import { faqItems } from '../data/faq'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <motion.h2
          className="text-center font-display text-3xl font-bold md:text-4xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Frequently asked questions
        </motion.h2>
        <ul className="mt-10 space-y-3">
          {faqItems.map((item, i) => {
            const expanded = open === i
            return (
              <motion.li
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel overflow-hidden"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
                  onClick={() => setOpen(expanded ? null : i)}
                  aria-expanded={expanded}
                >
                  {item.q}
                  <span className="text-accent text-xl leading-none">{expanded ? '−' : '+'}</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm leading-relaxed text-muted">{item.a}</p>
                </motion.div>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}