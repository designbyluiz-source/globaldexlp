import { useState } from 'react'
import Reveal from './ui/Reveal.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

export default function Careers() {
  const { t } = useLang()
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="carreiras" className="fg-section careers-section">
      <div className="careers-grid">

        {/* ── Left ── */}
        <div className="careers-left">
          <Reveal>
            <p className="careers-eyebrow">{t('careers.eyebrow')}</p>
            <h2 className="h2">
              {t('careers.titleA')}<br />
              <span className="teal">{t('careers.titleB')}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lead careers-lead">
              {t('careers.lead')}
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="careers-soon">
              <span className="careers-soon-dot" />
              {t('careers.soon')}
            </div>
          </Reveal>
        </div>

        {/* ── Right — form ── */}
        <Reveal y={32} delay={0.05} className="careers-form-wrap">
          {sent ? (
            <div className="careers-sent">
              <div className="careers-sent-icon">✓</div>
              <h3>{t('careers.sentTitle')}</h3>
              <p>{t('careers.sentText')}</p>
            </div>
          ) : (
            <form className="careers-form" onSubmit={handleSubmit} noValidate>
              <h3 className="careers-form-title">{t('careers.formTitle')}</h3>
              <p className="careers-form-sub">
                {t('careers.formSub')}
              </p>

              <div className="careers-fields">
                <label className="careers-label">
                  {t('careers.fullName')}
                  <input className="careers-input" type="text" placeholder={t('careers.fullNamePlaceholder')} required />
                </label>

                <label className="careers-label">
                  {t('careers.email')}
                  <input className="careers-input" type="email" placeholder="seu@email.com" required />
                </label>

                <label className="careers-label">
                  {t('careers.area')}
                  <select className="careers-input careers-select" defaultValue="" required>
                    <option value="" disabled>{t('careers.areaPlaceholder')}</option>
                    <option>{t('careers.areaEng')}</option>
                    <option>{t('careers.areaDesign')}</option>
                    <option>{t('careers.areaMkt')}</option>
                    <option>{t('careers.areaFin')}</option>
                    <option>{t('careers.areaOps')}</option>
                    <option>{t('careers.areaOther')}</option>
                  </select>
                </label>

                <label className="careers-label">
                  {t('careers.linkedin')}
                  <input className="careers-input" type="url" placeholder="https://linkedin.com/in/…" />
                </label>
              </div>

              <button type="submit" className="btn btn-primary careers-submit">
                {t('careers.submit')}
              </button>
            </form>
          )}
        </Reveal>

      </div>
    </section>
  )
}
