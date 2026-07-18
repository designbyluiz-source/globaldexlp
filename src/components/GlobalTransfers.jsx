import Reveal from './ui/Reveal.jsx'
import RotatingEarth from './ui/wireframe-dotted-globe.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

export default function GlobalTransfers() {
  const { t } = useLang()
  return (
    <section
      id="global"
      className="section-pad"
      style={{ overflow: 'hidden', contentVisibility: 'auto', containIntrinsicSize: '0 900px' }}
    >
      <div className="container">
        <div style={{
          display:        'flex',
          alignItems:     'center',
          gap:            'clamp(32px, 6vw, 80px)',
          flexWrap:       'wrap',
        }}>

          {/* ── Globe (left) — CSS animation, sem scale (evita leitura de layout pelo framer) ── */}
          <div className="globe-wrap">
            <div className="globe-glow" aria-hidden="true" />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <RotatingEarth />
            </div>
          </div>

          {/* ── Copy (right) ── */}
          <div style={{ flex: '1 1 280px', maxWidth: 480 }}>
            <Reveal>
              <h2 className="h2">
                {t('global.titleA')}<br />
                <span className="teal">{t('global.titleB')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ marginTop: 22 }}>
                {t('global.lead')}
              </p>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  )
}
