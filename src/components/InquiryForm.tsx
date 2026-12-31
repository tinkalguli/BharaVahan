import { motion } from 'framer-motion'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { isGoogleFormConfigured } from '../config/env'
import { googleFormActionUrl, siteConfig, whatsappLink } from '../config/site'

type FormState = {
  name: string
  phone: string
  email: string
  pickupDate: string
  returnDate: string
  carType: string
  tripType: string
  message: string
}

const initial: FormState = {
  name: '',
  phone: '',
  email: '',
  pickupDate: '',
  returnDate: '',
  carType: 'Sedan',
  tripType: 'Self-drive',
  message: '',
}

const carOptions = ['Hatchback', 'Sedan', 'SUV', 'Premium / Innova']
const tripOptions = ['Self-drive', 'Chauffeur', 'Airport transfer', 'Outstation']

export function InquiryForm() {
  const [form, setForm] = useState<FormState>(initial)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [sentName, setSentName] = useState('')
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const { entries } = siteConfig.googleForm

  const configured = isGoogleFormConfigured()

  useEffect(() => {
    if (status !== 'sent') return
    const t = window.setTimeout(() => setStatus('idle'), 10_000)
    return () => window.clearTimeout(t)
  }, [status])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!configured) {
      setStatus('error')
      return
    }
    setStatus('sending')
    const hiddenForm = document.getElementById('google-form-proxy') as HTMLFormElement | null
    if (hiddenForm) {
      const map: [string, string][] = [
        [entries.name, form.name],
        [entries.phone, form.phone],
        [entries.email, form.email],
        [entries.pickupDate, form.pickupDate],
        [entries.returnDate, form.returnDate],
        [entries.carType, form.carType],
        [entries.tripType, form.tripType],
        [entries.message, form.message],
      ]
      for (const [name, value] of map) {
        const el = hiddenForm.elements.namedItem(name) as HTMLInputElement | null
        if (el) el.value = value
      }
      hiddenForm.submit()
      setTimeout(() => {
        setSentName(form.name.trim())
        setForm(initial)
        setStatus('sent')
      }, 800)
    } else {
      setStatus('error')
    }
  }

  return (
    <section id="inquiry" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold md:text-4xl">Book your ride</h2>
            <p className="mt-4 text-muted">
              Fill in your trip details. We&apos;ll call or WhatsApp you within business hours.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted">
              <li>• Valid driving license required for self-drive</li>
              <li>• Security deposit as per vehicle class</li>
              <li>• Fuel policy explained in your quote</li>
            </ul>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            className="glass-panel glow-ring space-y-4 p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {status === 'sent' && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-accent/35 bg-accent/15 px-4 py-3.5 text-sm"
              >
                <p className="font-semibold text-foreground">Inquiry sent</p>
                <p className="mt-1 text-muted">
                  Thanks{sentName ? `, ${sentName.split(' ')[0]}` : ''}. We&apos;ll call or WhatsApp you within business hours.
                  Need a faster reply?{' '}
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline-offset-2 hover:underline"
                  >
                    Message us on WhatsApp
                  </a>
                  .
                </p>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className={inputCls}
                  autoComplete="name"
                />
              </Field>
              <Field label="Phone" required>
                <input
                  required
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputCls}
                  autoComplete="tel"
                />
              </Field>
            </div>
            <Field label="Email">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className={inputCls}
                autoComplete="email"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Pickup date" required>
                <input
                  required
                  name="pickupDate"
                  type="date"
                  value={form.pickupDate}
                  onChange={(e) => update('pickupDate', e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="Return date" required>
                <input
                  required
                  name="returnDate"
                  type="date"
                  value={form.returnDate}
                  onChange={(e) => update('returnDate', e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Car preference">
                <select
                  name="carType"
                  value={form.carType}
                  onChange={(e) => update('carType', e.target.value)}
                  className={inputCls}
                >
                  {carOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Trip type">
                <select
                  name="tripType"
                  value={form.tripType}
                  onChange={(e) => update('tripType', e.target.value)}
                  className={inputCls}
                >
                  {tripOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Message">
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                className={inputCls}
                placeholder="Pickup location, flight number, special requests…"
              />
            </Field>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-full bg-accent py-3.5 font-semibold text-on-accent disabled:opacity-60"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {status === 'sending' ? 'Sending…' : 'Submit inquiry'}
            </motion.button>
            {status === 'error' && (
              <p className="text-center text-sm text-red-400">
                Something went wrong. Please try again or message us on WhatsApp.
              </p>
            )}
          </motion.form>
        </div>
      </div>

      {/* Posts to Google Forms without page navigation */}
      <iframe ref={iframeRef} name="google-form-iframe" title="Form submission" className="hidden h-0 w-0 border-0" />
      <form
        id="google-form-proxy"
        action={googleFormActionUrl()}
        method="POST"
        target="google-form-iframe"
        className="hidden"
      >
        <input name={entries.name} value={form.name} readOnly />
        <input name={entries.phone} value={form.phone} readOnly />
        <input name={entries.email} value={form.email} readOnly />
        <input name={entries.pickupDate} value={form.pickupDate} readOnly />
        <input name={entries.returnDate} value={form.returnDate} readOnly />
        <input name={entries.carType} value={form.carType} readOnly />
        <input name={entries.tripType} value={form.tripType} readOnly />
        <input name={entries.message} value={form.message} readOnly />
      </form>
    </section>
  )
}

const inputCls =
  'w-full rounded-xl border border-glass-border bg-midnight-elevated px-4 py-3 text-foreground placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/50'

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-foreground/80">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  )
}