import { useState } from 'react'
import Reveal from './ui/Reveal.jsx'
import AtTransferDemo from './AtTransferDemo.jsx'
import { IconAt, IconCard, IconCoins } from './ui/icons.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

export default function AtTransfers() {
  const { t } = useLang()
  const [active, setActive] = useState('transfer')

  const FEATURES = [
    { id: 'card',     icon: <IconCard />,  title: t('atTransfers.cardTitle'),     text: t('atTransfers.cardText') },
    { id: 'transfer', icon: <IconAt />,    title: t('atTransfers.transferTitle'), text: t('atTransfers.transferText') },
    { id: 'staking',  icon: <IconCoins />, title: t('atTransfers.stakingTitle'),  text: t('atTransfers.stakingText') },
  ]

  return (
    <section id="transferencias" className="section-pad section-pad--sm">
      <div className="container">
        <div className="transfer-split">
          <div className="transfer-copy">
            <Reveal>
              <h2 className="h2">
                {t('atTransfers.titleA')}
                <br />
                <span className="teal">{t('atTransfers.titleB')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ marginTop: 22, maxWidth: 520 }}>
                {t('atTransfers.lead')}
              </p>
            </Reveal>
            <div className="feature-list">
              {FEATURES.map((f, i) => (
                <Reveal key={f.id} delay={0.16 + i * 0.1}>
                  <div
                    className={`feature-item ${active === f.id ? 'active' : ''}`}
                    onMouseEnter={() => setActive(f.id)}
                    onFocus={() => setActive(f.id)}
                    tabIndex={0}
                    role="button"
                    aria-pressed={active === f.id}
                  >
                    <div className="fi-icon" style={{ animationDelay: `${i * 0.6}s` }}>
                      {f.icon}
                    </div>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal y={36} delay={0.05}>
            <AtTransferDemo flow={active} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
