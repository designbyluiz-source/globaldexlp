import { IconLock, IconEye, IconBolt } from './ui/icons.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

export default function Yields() {
  const { t } = useLang()
  const BLOCKS = [
    { icon: <IconLock width={22} height={22} />, title: t('yields.b1Title'), tagline: t('yields.b1Tagline'), desc: t('yields.b1Desc') },
    { icon: <IconEye width={22} height={22} />,  title: t('yields.b2Title'), tagline: t('yields.b2Tagline'), desc: t('yields.b2Desc') },
    { icon: <IconBolt width={22} height={22} />, title: t('yields.b3Title'), tagline: t('yields.b3Tagline'), desc: t('yields.b3Desc') },
  ]
  return (
    <section id="protecao" className="section-pad section-pad--sm">
      <div className="container">
        <div className="yields-grid">
          {BLOCKS.map((b) => (
            <div key={b.title} className="yields-cell">
              <div className="yields-icon">
                {b.icon}
              </div>
              <h3 className="yields-title">{b.title}</h3>
              <p className="yields-tagline">{b.tagline}</p>
              <p className="yields-desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
