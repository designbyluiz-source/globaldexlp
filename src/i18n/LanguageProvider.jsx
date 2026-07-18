import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { dict } from './translations.js'

export const LANGS = [
  { code: 'pt', label: 'PT', name: 'Português', htmlLang: 'pt-BR' },
  { code: 'en', label: 'EN', name: 'English',    htmlLang: 'en' },
  { code: 'es', label: 'ES', name: 'Español',    htmlLang: 'es' },
]
const CODES = LANGS.map((l) => l.code)
const DEFAULT = 'pt'
const STORAGE_KEY = 'gd-lang'

const LanguageContext = createContext(null)

function readInitial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (CODES.includes(saved)) return saved
  } catch { /* ignore */ }
  return DEFAULT
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitial)

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang) || LANGS[0]
    document.documentElement.lang = meta.htmlLang
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
  }, [lang])

  // t('a.b.c') — busca no idioma atual; cai pro PT se faltar; devolve a chave se não achar.
  const t = useCallback((key) => {
    const get = (root) => key.split('.').reduce((o, k) => (o == null ? o : o[k]), root)
    const v = get(dict[lang])
    if (v != null) return v
    const fallback = get(dict[DEFAULT])
    return fallback != null ? fallback : key
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang precisa estar dentro de <LanguageProvider>')
  return ctx
}
