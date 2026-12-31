export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'bharavahan-theme'

export function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    if (value === 'light' || value === 'dark') return value
  } catch {
    /* ignore */
  }
  return null
}

export function applyTheme(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) {
    meta.content = theme === 'dark' ? '#0b0814' : '#f8f6fc'
  }
}

export function initTheme(): Theme {
  const theme = getStoredTheme() ?? 'light'
  applyTheme(theme)
  return theme
}