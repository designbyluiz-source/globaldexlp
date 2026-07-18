import { useState, useEffect } from 'react'
import { useTerms, TERMS_IDS } from '../i18n/termsDict.js'

// ─── Tab pills ─────────────────────────────────────────────────────────────

function Tabs({ docs, active, onChange }) {
  return (
    <div className="termos-tabs" role="tablist">
      {docs.map((doc) => (
        <button
          key={doc.id}
          role="tab"
          aria-selected={active === doc.id}
          className={`termos-tab${active === doc.id ? ' termos-tab--active' : ''}`}
          onClick={() => onChange(doc.id)}
        >
          {doc.label}
        </button>
      ))}
    </div>
  )
}

// ─── Document renderer ──────────────────────────────────────────────────────

function SectionContent({ content }) {
  return content.map((block, i) =>
    block.type === 'list' ? (
      <ul key={i} className="termos-section-bullets">
        {block.items.map((it, j) => <li key={j}>{it}</li>)}
      </ul>
    ) : (
      <p key={i} className="termos-section-body">{block.text}</p>
    )
  )
}

function DocView({ doc, lastUpdateLabel }) {
  return (
    <div className="termos-doc">
      <div className="termos-doc-header">
        <h2 className="termos-doc-title">{doc.label}</h2>
        <p className="termos-doc-date">{lastUpdateLabel} {doc.lastUpdate}</p>
      </div>
      {doc.intro && (
        <div className="termos-intro">
          {doc.intro.map((t, i) => <p key={i} className="termos-section-body">{t}</p>)}
        </div>
      )}
      <div className="termos-sections">
        {doc.sections.map((s) => (
          <div key={s.n} className="termos-section">
            <h3 className="termos-section-title">
              <span className="termos-section-n">{s.n}.</span> {s.title}
            </h3>
            {s.content ? (
              <SectionContent content={s.content} />
            ) : (
              <>
                {s.body && <p className="termos-section-body">{s.body}</p>}
                {s.bullets && (
                  <ul className="termos-section-bullets">
                    {s.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Hash helpers ───────────────────────────────────────────────────────────

function hashToDocId(hash) {
  // #/termos/pld → 'pld'
  const m = hash.match(/^#\/termos\/(.+)$/)
  if (!m) return TERMS_IDS[0]
  return TERMS_IDS.includes(m[1]) ? m[1] : TERMS_IDS[0]
}

// ─── Main TermosPage ────────────────────────────────────────────────────────

export default function TermosPage() {
  const { docs, ui } = useTerms()
  const [activeId, setActiveId] = useState(() => hashToDocId(window.location.hash))

  const activeDoc = docs.find((d) => d.id === activeId) ?? docs[0]

  function changeTab(id) {
    setActiveId(id)
    window.history.replaceState(null, '', `#/termos/${id}`)
    document.getElementById('termos-top')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Sync if user navigates with browser back/forward
  useEffect(() => {
    const onHashChange = () => setActiveId(hashToDocId(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <div className="termos-page" id="termos-top">
      {/* Header */}
      <div className="termos-hero">
        <p className="termos-eyebrow">{ui.eyebrow}</p>
        <h1 className="termos-h1">{ui.h1}</h1>
        <p className="termos-sub">{ui.sub}</p>
      </div>

      {/* Rails container */}
      <div className="termos-body fg-section">
        <Tabs docs={docs} active={activeId} onChange={changeTab} />
        <DocView doc={activeDoc} lastUpdateLabel={ui.lastUpdate} />
      </div>
    </div>
  )
}
