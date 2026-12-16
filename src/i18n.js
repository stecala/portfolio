import { createI18n } from 'vue-i18n'
import en from './locales/en.js'
import fr from './locales/fr.js'
import it from './locales/it.js'

export const LOCALES = [
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'it', label: 'IT', name: 'Italiano' },
]

const STORAGE_KEY = 'locale'
const codes = LOCALES.map((l) => l.code)

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Order: ?lang= in the URL, then the visitor's last choice, then the browser language, then English.
function detectLocale() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (codes.includes(fromUrl)) return fromUrl
  const stored = readStored()
  if (codes.includes(stored)) return stored
  for (const lang of navigator.languages || [navigator.language]) {
    const short = (lang || '').slice(0, 2).toLowerCase()
    if (codes.includes(short)) return short
  }
  return 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'en',
  messages: { en, fr, it },
})

// Keeps <html lang>, the title and the meta description in step with the chosen language.
export function applyLocale(code) {
  const { t } = i18n.global
  i18n.global.locale.value = code
  document.documentElement.lang = code
  document.title = t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for this visit only.
  }
}
