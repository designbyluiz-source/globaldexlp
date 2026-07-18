import Reveal from './ui/Reveal.jsx'
import Counter from './ui/Counter.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

export default function StatsBand() {
  const { t } = useLang()
  const STATS = [
    { el: <Counter value={4} prefix="R$ " suffix=" bi+" />, desc: t('stats.volume') },
    { el: <Counter value={99.99} decimals={2} suffix="%" />, desc: t('stats.uptime') },
    { el: <Counter value={100} suffix=" mil+" />, desc: t('stats.clients') },
  ]
  return (
    <section className="stats-band">
      <div className="container">
        <Reveal>
          <div className="stats-band-grid">
            {STATS.map((s, i) => (
              <div className="stat-block" key={i}>
                <div className="big">{s.el}</div>
                <div className="desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
