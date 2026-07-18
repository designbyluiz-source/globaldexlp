import StoreButtons from './ui/StoreButtons.jsx'
import { IconArrow, IconCheck } from './ui/icons.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

export default function FinalCTA() {
  const { t } = useLang()
  const PERKS = [t('finalCta.perk1'), t('finalCta.perk2'), t('finalCta.perk3')]
  return (
    <section id="criar-conta" className="finalcta">
        <div className="finalcta-grid">

          {/* Left */}
          <div className="finalcta-left">
            <p className="finalcta-eyebrow">{t('finalCta.eyebrow')}</p>
            <h2 className="h2 finalcta-heading">
              {t('finalCta.headingA')}<br />{t('finalCta.headingB')}{' '}
              <span className="teal">{t('finalCta.headingC')}</span>
            </h2>
            <p className="lead finalcta-lead">
              {t('finalCta.lead')}
            </p>
            <ul className="finalcta-perks">
              {PERKS.map((p) => (
                <li key={p}>
                  <span className="finalcta-check">
                    <IconCheck width={11} height={11} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: CTA card */}
          <div className="finalcta-card">
            <div className="finalcta-card-header">
              <h3 className="finalcta-card-title">{t('finalCta.cardTitle')}</h3>
              <p className="finalcta-card-sub">
                {t('finalCta.cardSub')}
              </p>
            </div>

            <a
              href="https://app.globaldex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg finalcta-btn"
            >
              {t('finalCta.browserBtn')} <IconArrow width={18} height={18} />
            </a>

            <div className="finalcta-divider">
              <span>{t('finalCta.divider')}</span>
            </div>

            <StoreButtons />
          </div>

        </div>
    </section>
  )
}
