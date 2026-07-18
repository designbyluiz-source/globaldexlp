import StoreButtons from './ui/StoreButtons.jsx'
import HeroScene from './HeroScene.jsx'
import { IconArrow } from './ui/icons.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

// Hero completamente sem framer-motion — CSS animations no compositor thread.
// Isso move framer-motion para fora do bundle inicial (~100KB a menos no parse).
export default function Hero() {
  const { t } = useLang()
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <HeroScene />
        <div className="veil" />
      </div>

      <div className="container hero-content">
        <div className="hero-copy">
          <h1 className="display hero-h1-anim">
            {t('hero.titleA')}<br />
            <span className="teal">{t('hero.titleB')}</span>
          </h1>

          {/* stagger: delay 0.2s + 0.13s por item, igual ao Framer Motion anterior */}
          <p className="lead hero-anim" style={{ '--hero-delay': '0.33s' }}>
            {t('hero.lead')}
          </p>

          <div className="hero-actions hero-anim" style={{ '--hero-delay': '0.46s' }}>
            <StoreButtons />
          </div>

          <div className="hero-anim" style={{ '--hero-delay': '0.59s', marginTop: 18 }}>
            <a
              href="#criar-conta"
              style={{
                color: 'var(--ink-soft)',
                fontWeight: 500,
                fontSize: '0.95rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {t('hero.browserCta')} <IconArrow width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
