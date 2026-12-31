/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_FORM_ID: string
  readonly VITE_GOOGLE_FORM_ENTRY_NAME: string
  readonly VITE_GOOGLE_FORM_ENTRY_PHONE: string
  readonly VITE_GOOGLE_FORM_ENTRY_EMAIL: string
  readonly VITE_GOOGLE_FORM_ENTRY_PICKUP_DATE: string
  readonly VITE_GOOGLE_FORM_ENTRY_RETURN_DATE: string
  readonly VITE_GOOGLE_FORM_ENTRY_CAR_TYPE: string
  readonly VITE_GOOGLE_FORM_ENTRY_TRIP_TYPE: string
  readonly VITE_GOOGLE_FORM_ENTRY_MESSAGE: string
  readonly VITE_GOOGLE_MAPS_PLACE_URL: string
  readonly VITE_GOOGLE_REVIEW_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}