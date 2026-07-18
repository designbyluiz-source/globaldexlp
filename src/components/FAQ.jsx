import { useState } from 'react'
import Reveal from './ui/Reveal.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

function FaqItem({ item, index, open, onToggle }) {
  const isOpen = open === index

  return (
    <div className={`faq-item${isOpen ? ' faq-item--open' : ''}`}>
      <button
        className="faq-question"
        aria-expanded={isOpen}
        onClick={() => onToggle(index)}
      >
        <span>{item.q}</span>
        <span className="faq-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <line x1="9" y1="3" x2="9" y2="15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
              style={{ transform: isOpen ? 'scaleY(0)' : 'scaleY(1)', transformOrigin: 'center', transition: 'transform 0.25s ease' }}
            />
            <line x1="3" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        className="faq-answer"
        style={{
          maxHeight: isOpen ? '300px' : '0',
          opacity:   isOpen ? 1 : 0,
        }}
      >
        <p>{item.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const { t } = useLang()
  const [open, setOpen] = useState(null)
  const ITEMS = t('faq.items')

  const toggle = (i) => setOpen((prev) => (prev === i ? null : i))

  return (
    <section id="faq" className="section-pad section-pad--sm">
      <div className="container">

        <Reveal>
          <div className="faq-header">
            <p className="faq-eyebrow">{t('faq.eyebrow')}</p>
            <h2 className="h2">{t('faq.heading')}</h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="faq-list">
            {ITEMS.map((item, i) => (
              <FaqItem
                key={i}
                item={item}
                index={i}
                open={open}
                onToggle={toggle}
              />
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  )
}
