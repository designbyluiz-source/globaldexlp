import { useLang } from '../i18n/LanguageProvider.jsx'

export default function PageBanner() {
  const { t } = useLang()
  return (
    <section className="page-banner-section" aria-hidden="true">
      <div className="page-banner-rail">
        <div className="page-banner">
          <picture>
            <source srcSet="/fundoseparador.webp" type="image/webp" />
            <img src="/fundoseparador.png" alt="" className="page-banner-bg" aria-hidden="true" width="1200" height="379" />
          </picture>
          <div className="page-banner-content">
            <div className="page-banner-pills">
              <span>{t('banner.secure')}</span>
              <span>{t('banner.global')}</span>
              <span>{t('banner.instant')}</span>
            </div>
            <img src="/logo.svg" alt="GlobalDex" className="page-banner-brand" loading="lazy" decoding="async" width="160" height="40" />
          </div>
        </div>
      </div>
    </section>

  )
}
