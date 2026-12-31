/**
 * Integration settings from `.env` (Vite: must be prefixed with VITE_).
 * Copy `.env.example` → `.env` and edit after you change form or Maps links.
 */
function readEnv(key: keyof ImportMetaEnv, fallback = ''): string {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
}

export const envConfig = {
  googleFormId: readEnv('VITE_GOOGLE_FORM_ID', 'YOUR_FORM_ID'),
  googleFormEntryName: readEnv('VITE_GOOGLE_FORM_ENTRY_NAME', 'entry.000000000'),
  googleFormEntryPhone: readEnv('VITE_GOOGLE_FORM_ENTRY_PHONE', 'entry.000000001'),
  googleFormEntryEmail: readEnv('VITE_GOOGLE_FORM_ENTRY_EMAIL', 'entry.000000002'),
  googleFormEntryPickupDate: readEnv('VITE_GOOGLE_FORM_ENTRY_PICKUP_DATE', 'entry.000000003'),
  googleFormEntryReturnDate: readEnv('VITE_GOOGLE_FORM_ENTRY_RETURN_DATE', 'entry.000000004'),
  googleFormEntryCarType: readEnv('VITE_GOOGLE_FORM_ENTRY_CAR_TYPE', 'entry.000000005'),
  googleFormEntryTripType: readEnv('VITE_GOOGLE_FORM_ENTRY_TRIP_TYPE', 'entry.000000006'),
  googleFormEntryMessage: readEnv('VITE_GOOGLE_FORM_ENTRY_MESSAGE', 'entry.000000007'),
  googleMapsPlaceUrl: readEnv(
    'VITE_GOOGLE_MAPS_PLACE_URL',
    'https://maps.google.com/?q=BharaVahan+Car+Rental+Guwahati',
  ),
  googleReviewUrl: readEnv('VITE_GOOGLE_REVIEW_URL', 'https://g.page/r/YOUR_GOOGLE_REVIEW_LINK/review'),
} as const

export function isGoogleFormConfigured(): boolean {
  if (envConfig.googleFormId === 'YOUR_FORM_ID' || !envConfig.googleFormId) return false
  const entryValues = [
    envConfig.googleFormEntryName,
    envConfig.googleFormEntryPhone,
    envConfig.googleFormEntryEmail,
    envConfig.googleFormEntryPickupDate,
    envConfig.googleFormEntryReturnDate,
    envConfig.googleFormEntryCarType,
    envConfig.googleFormEntryTripType,
    envConfig.googleFormEntryMessage,
  ]
  return entryValues.every((e) => e.startsWith('entry.') && !e.includes('000000'))
}