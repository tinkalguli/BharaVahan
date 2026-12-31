import { envConfig } from './env'

/**
 * Site content & contact. Google Form / Maps URLs come from `.env` — see `.env.example`.
 */
export const siteConfig = {
  name: 'BharaVahan',
  tagline: 'Premium car rental — self-drive & chauffeur',
  legalName: 'BharaVahan Car Rental',
  description:
    'BharaVahan offers reliable self-drive and chauffeur car rentals for airport transfers, city rides, and outstation trips. Book via WhatsApp or inquiry form.',
  url: 'https://bharavahan.com', // replace with your deployed domain
  locale: 'en_IN',
  phoneDisplay: '+91 86387 32673',
  email: 'support@bharavahan.com',
  address: {
    streetAddress: 'Guwahati',
    addressLocality: 'Guwahati',
    addressRegion: 'Assam',
    postalCode: '781001',
    addressCountry: 'IN',
  },
  hours: 'Mon–Sun: 8:00 AM – 12:00 AM',
  /** E.164 without + — e.g. 919876543210 */
  whatsappNumber: '918638732673',
  whatsappDefaultMessage:
    'Hi BharaVahan, I would like to rent a car. Please share availability and pricing.',
  googleForm: {
    formId: envConfig.googleFormId,
    entries: {
      name: envConfig.googleFormEntryName,
      phone: envConfig.googleFormEntryPhone,
      email: envConfig.googleFormEntryEmail,
      pickupDate: envConfig.googleFormEntryPickupDate,
      returnDate: envConfig.googleFormEntryReturnDate,
      carType: envConfig.googleFormEntryCarType,
      tripType: envConfig.googleFormEntryTripType,
      message: envConfig.googleFormEntryMessage,
    },
  },
  googleMapsPlaceUrl: envConfig.googleMapsPlaceUrl,
  googleReviewUrl: envConfig.googleReviewUrl,
  social: {
    instagram: '',
    facebook: '',
  },
} as const

export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.whatsappDefaultMessage)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`
}

export function googleFormActionUrl(): string {
  const { formId } = siteConfig.googleForm
  return `https://docs.google.com/forms/d/e/${formId}/formResponse`
}