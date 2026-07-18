import { useState, useRef, useEffect } from 'react'
import { useLang, LANGS } from '../../i18n/LanguageProvider.jsx'

// Seletor de idioma (PT / EN / ES) com dropdown. Lembra a escolha (localStorage).
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = LANGS.find((l) => l.code === lang) || LANGS[0]

  return (
    <div className="lang-switch" ref={ref}>
      <button
        type="button"
        className="lang-switch-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('language.label')}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 12h18M12 2.75c2.4 2.4 3.6 5.8 3.6 9.25S14.4 19.85 12 21.25M12 2.75c-2.4 2.4-3.6 5.8-3.6 9.25S9.6 19.85 12 21.25"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>{current.label}</span>
      </button>

      {open && (
        <ul className="lang-menu" role="listbox" aria-label={t('language.label')}>
          {LANGS.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                className={`lang-option${l.code === lang ? ' lang-option--active' : ''}`}
                onClick={() => { setLang(l.code); setOpen(false) }}
              >
                <span className="lang-option-code">{l.label}</span>
                <span className="lang-option-name">{l.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
