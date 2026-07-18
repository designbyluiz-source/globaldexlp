import { useEffect, useRef, useState, useCallback } from 'react'
import Logo from './ui/Logo.jsx'
import LanguageSwitcher from './ui/LanguageSwitcher.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'
import { IconApple, IconGooglePlay } from './ui/icons.jsx'

// Navbar sem framer-motion — CSS animations no compositor thread.
// Header: entrada via .nav-enter-anim
// Mobile menu: montado/desmontado com animação de saída via estado `closing`

const LINKS = [
  { key: 'comoFunciona', href: '#transferencias' },
  { key: 'features',     href: '#features' },
  { key: 'blog',         href: '#/blog' },
  { key: 'faq',          href: '#faq' },
]

const MENU_DURATION = 280 // ms — deve bater com a CSS transition

export default function Navbar() {
  const { t } = useLang()
  const headerRef  = useRef(null)
  const [open,    setOpen]    = useState(false)
  const [visible, setVisible] = useState(false) // controla montagem no DOM
  const timerRef  = useRef(null)

  // Scroll handler — adiciona classe .scrolled no header
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        el.classList.toggle('scrolled', window.scrollY > 24)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu = useCallback(() => {
    clearTimeout(timerRef.current)
    setVisible(true)
    // um frame depois para garantir que o DOM montou antes de adicionar .open
    requestAnimationFrame(() => setOpen(true))
  }, [])

  const closeMenu = useCallback(() => {
    setOpen(false) // dispara animação de saída via CSS
    timerRef.current = setTimeout(() => setVisible(false), MENU_DURATION)
  }, [])

  const toggleMenu = useCallback(() => {
    if (open) closeMenu(); else openMenu()
  }, [open, openMenu, closeMenu])

  // Fechar ao clicar em link
  const handleLinkClick = useCallback(() => closeMenu(), [closeMenu])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  return (
    <header ref={headerRef} className="nav nav-enter-anim">
      <div className="nav-pill">
        <Logo onClick={closeMenu} />

        <nav className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{t(`nav.${l.key}`)}</a>
          ))}
        </nav>

        <div className="nav-right">
          <div className="store-icons">
            <span className="store-icon-btn store-icon-btn--disabled" aria-label="App Store — em breve" aria-disabled="true">
              <IconApple width={15} height={15} />
            </span>
            <a
              href="https://play.google.com/store/apps/details?id=com.bandex&hl=pt_BR"
              target="_blank"
              rel="noopener noreferrer"
              className="store-icon-btn"
              aria-label="Baixar no Google Play"
            >
              <IconGooglePlay width={14} height={14} />
            </a>
          </div>
          <LanguageSwitcher />
          <a href="https://banking.globaldex.io/login" className="btn btn-ghost">{t('nav.entrar')}</a>
          <a href="https://banking.globaldex.io/login" className="btn btn-primary">{t('nav.criarConta')}</a>
          <button
            className="nav-burger"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <span style={{ transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
          </button>
        </div>
      </div>

      {visible && (
        <nav
          className={`nav-mobile-menu${open ? ' nav-mobile-menu--open' : ''}`}
          style={{
            position: 'absolute',
            top: 80,
            left: 16,
            right: 16,
            padding: '14px 22px 22px',
            borderRadius: 24,
            background: 'rgba(14,11,7,0.96)',
            border: '1px solid var(--border-strong)',
            backdropFilter: 'blur(18px)',
          }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleLinkClick}
              style={{
                display: 'block',
                padding: '14px 0',
                fontSize: '1.1rem',
                fontWeight: 500,
                borderBottom: '1px solid var(--border)',
              }}
            >
              {t(`nav.${l.key}`)}
            </a>
          ))}
          <a
            href="https://banking.globaldex.io/login"
            className="btn btn-ghost"
            onClick={handleLinkClick}
            style={{ marginTop: 18, width: '100%', justifyContent: 'center' }}
          >
            {t('nav.entrar')}
          </a>
          <a
            href="https://banking.globaldex.io/login"
            className="btn btn-primary btn-lg"
            onClick={handleLinkClick}
            style={{ marginTop: 8, width: '100%', justifyContent: 'center' }}
          >
            {t('nav.criarConta')}
          </a>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
            <LanguageSwitcher />
          </div>
        </nav>
      )}
    </header>
  )
}
