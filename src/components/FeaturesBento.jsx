import React, { useState, useEffect, useRef } from 'react'
import { useLang } from '../i18n/LanguageProvider.jsx'

const SRC = (id) =>
  `https://cdn.jsdelivr.net/npm/cryptocurrency-icons@0.18.1/svg/color/${id}.svg`

const SWAP_PAIRS = [
  { from: { id: 'btc', sym: 'BTC', name: 'Bitcoin'  }, to: { id: 'usdt', sym: 'USDT', name: 'Tether'   } },
  { from: { id: 'eth', sym: 'ETH', name: 'Ethereum' }, to: { id: 'usdc', sym: 'USDC', name: 'USD Coin' } },
  { from: { id: 'sol', sym: 'SOL', name: 'Solana'   }, to: { id: 'usdt', sym: 'USDT', name: 'Tether'   } },
]
const RATES = [
  { label: '1 BTC ≈', value: 'R$ 87.792' },
  { label: '1 ETH ≈', value: 'R$ 17.460' },
  { label: '1 SOL ≈', value: 'R$ 1.190'  },
]
const APY_COINS = [
  { id: 'eth', sym: 'ETH', apy: '4.8' },
  { id: 'sol', sym: 'SOL', apy: '6.2' },
  { id: 'btc', sym: 'BTC', apy: '3.1' },
]
const SEND_COINS = [
  { id: 'btc', sym: 'BTC', addr: '1A1zP...vAB4' },
  { id: 'eth', sym: 'ETH', addr: '0x7f3a...d82c' },
  { id: 'sol', sym: 'SOL', addr: 'So11...111'   },
]
const RECEIVE_COINS = [
  { id: 'btc', sym: 'BTC' },
  { id: 'eth', sym: 'ETH' },
  { id: 'usdt', sym: 'USDT' },
]

/* helper: roda um script de fases com clearTimeout imediato no cleanup */
function useScriptLoop(hovered, SCRIPT, onStep, onReset) {
  const tidRef = useRef(null)
  useEffect(() => {
    if (!tidRef.current) {} // prevent lint warning
    if (!hovered) { clearTimeout(tidRef.current); onReset?.(); return }
    let si = 0
    const step = () => {
      const [phase, delay] = SCRIPT[si]
      onStep(phase, si)
      si = (si + 1) % SCRIPT.length
      tidRef.current = setTimeout(step, delay)
    }
    step()
    return () => clearTimeout(tidRef.current)
  }, [hovered]) // eslint-disable-line
}

/* ── Generic FeatureModal ── */
function FeatureModal({ open, onClose, eyebrowIcon, eyebrowLabel, title, desc, navPath, steps, preview }) {
  const { t } = useLang()
  const [animOpen, setAnimOpen] = useState(false)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => setAnimOpen(true))
    } else {
      setAnimOpen(false)
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open && !animOpen) return null

  return (
    <div
      className={`fm-overlay${animOpen ? ' fm-overlay--open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
    >
      <div className={`fm-card${animOpen ? ' fm-card--open' : ''}`}>
        <button className="fm-close" onClick={onClose} aria-label={t('features.ui.close')}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
        <div className="fm-body">
          <div className="fm-preview">
            <p className="fm-eyebrow">{eyebrowIcon} {eyebrowLabel}</p>
            <h2 className="fm-title">{title}</h2>
            {preview}
            <p className="fm-desc">{desc}</p>
          </div>
          <div className="fm-info">
            <div className="fm-where">
              <h3 className="fm-section-title">{t('features.ui.whereInApp')}</h3>
              <div className="fm-nav-path">
                {navPath.map((item, i) => (
                  <React.Fragment key={i}>
                    <span className={`fm-nav-item${i === 0 ? ' fm-nav-item--home' : ''}${i === navPath.length-1 ? ' fm-nav-item--active' : ''}`}>
                      {i === 0 && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>}
                      {item}
                    </span>
                    {i < navPath.length-1 && <span className="fm-nav-arrow">›</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="fm-steps">
              <h3 className="fm-section-title">{t('features.ui.howToUse')}</h3>
              {steps.map((s, i) => (
                <div key={i} className="fm-step">
                  <span className="fm-step-n">{String(i + 1).padStart(2, '0')}</span>
                  <div className="fm-step-body">
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#criar-conta" className="btn btn-primary fm-cta" onClick={onClose}>{t('features.ui.createAccount')}</a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Preview components ── */

function GlobalPreview() {
  const { t } = useLang()
  return (
    <div className="fm-map-wrap">
      <div className="fm-map-dots" />
      <svg viewBox="0 0 380 180" className="fm-map-svg" aria-hidden="true">
        <path d="M 72,140 Q 190,28 308,85" stroke="rgba(0,195,166,0.3)" strokeWidth="1.5" strokeDasharray="5 5" fill="none"/>
        <circle r="5" fill="var(--teal)" opacity="0.95">
          <animateMotion path="M 72,140 Q 190,28 308,85" dur="3.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.6 1"/>
        </circle>
        <circle cx="72" cy="140" r="5" fill="var(--teal)"/>
        <circle cx="72" cy="140" r="5" fill="none" stroke="var(--teal)" strokeWidth="1.5" opacity="0.5">
          <animate attributeName="r" values="5;20;5" dur="3s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite"/>
        </circle>
        <circle cx="308" cy="85" r="5" fill="var(--teal-bright)"/>
        <circle cx="308" cy="85" r="5" fill="none" stroke="var(--teal-bright)" strokeWidth="1.5" opacity="0.5">
          <animate attributeName="r" values="5;20;5" dur="3s" begin="1.5s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" begin="1.5s" repeatCount="indefinite"/>
        </circle>
        <text x="72" y="162" textAnchor="middle" fill="rgba(244,236,221,0.5)" fontSize="10" fontFamily="system-ui">🇧🇷 São Paulo</text>
        <text x="308" y="106" textAnchor="middle" fill="rgba(244,236,221,0.5)" fontSize="10" fontFamily="system-ui">🇦🇪 Dubai</text>
      </svg>
      <div className="fm-notif"><span className="fg-notif-dot"/>{t('features.ui.sentNotif')}</div>
    </div>
  )
}

function SwapPreview() {
  const { t } = useLang()
  const pair = SWAP_PAIRS[0]
  return (
    <div className="fg-sw-ui" style={{margin:'16px 0'}}>
      <div className="fg-sw-field">
        <span className="fg-sw-field-label">{t('features.ui.swapSend')}</span>
        <div className="fg-sw-field-row">
          <div className="fg-sw-field-val"><span className="fg-sw-dash">–</span><span className="fg-sw-amount">{pair.from.sym}</span></div>
          <div className="fg-sw-selector">
            <img src={SRC(pair.from.id)} width={22} height={22} alt={pair.from.sym} loading="lazy"/>
            <div className="fg-sw-sel-info"><span className="fg-sw-sel-name">{pair.from.sym}</span><span className="fg-sw-sel-sub">{pair.from.name}</span></div>
          </div>
        </div>
      </div>
      <div className="fg-sw-divider"><div className="fg-sw-btn fg-sw-btn--done"><IconSwap/></div></div>
      <div className="fg-sw-field">
        <span className="fg-sw-field-label">{t('features.ui.swapReceive')}</span>
        <div className="fg-sw-field-row">
          <div className="fg-sw-field-val"><span className="fg-sw-dash">–</span><span className="fg-sw-amount">{pair.to.sym}</span></div>
          <div className="fg-sw-selector">
            <img src={SRC(pair.to.id)} width={22} height={22} alt={pair.to.sym} loading="lazy"/>
            <div className="fg-sw-sel-info"><span className="fg-sw-sel-name">{pair.to.sym}</span><span className="fg-sw-sel-sub">{pair.to.name}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SendPreview() {
  const { t } = useLang()
  const coin = SEND_COINS[0]
  return (
    <div className="fg-send-ui" style={{margin:'16px 0'}}>
      <div className="fg-send-field">
        <span className="fg-send-field-label">{t('features.ui.address')}</span>
        <span className="fg-send-field-val">{coin.addr}</span>
      </div>
      <div className="fg-send-row">
        <div className="fg-send-coin">
          <img src={SRC(coin.id)} width={18} height={18} alt={coin.sym} loading="lazy"/>
          <span>{coin.sym}</span>
        </div>
        <button className="fg-send-btn fg-send-btn--done">{t('features.ui.sent')}</button>
      </div>
    </div>
  )
}

function ReceivePreview() {
  const coin = RECEIVE_COINS[0]
  const dots = [32,4,38,4,44,4,38,10,44,16,32,22,38,22,44,22,4,32,10,32,22,32,32,32,44,32,50,32,66,32,72,32,4,38,22,38,28,38,50,38,66,38,4,44,16,44,32,44,44,44,60,44,72,44,32,54,44,54,66,54,72,54,38,60,50,60,60,60,32,66,50,66,60,66,72,66,38,72,54,72,66,72]
  return (
    <div className="fg-qr-wrap" style={{margin:'16px 0'}}>
      <div className="fg-qr-coin">
        <img src={SRC(coin.id)} width={20} height={20} alt={coin.sym} loading="lazy"/>
        <span>{coin.sym}</span>
      </div>
      <svg viewBox="0 0 80 80" className="fg-qr-svg" aria-hidden="true">
        <rect x="4" y="4" width="22" height="22" rx="2.5" fill="none" stroke="rgba(0,195,166,0.7)" strokeWidth="1.8"/>
        <rect x="9" y="9" width="12" height="12" rx="1" fill="rgba(0,195,166,0.55)"/>
        <rect x="54" y="4" width="22" height="22" rx="2.5" fill="none" stroke="rgba(0,195,166,0.7)" strokeWidth="1.8"/>
        <rect x="59" y="9" width="12" height="12" rx="1" fill="rgba(0,195,166,0.55)"/>
        <rect x="4" y="54" width="22" height="22" rx="2.5" fill="none" stroke="rgba(0,195,166,0.7)" strokeWidth="1.8"/>
        <rect x="9" y="59" width="12" height="12" rx="1" fill="rgba(0,195,166,0.55)"/>
        {Array.from({length:dots.length/2},(_,i)=>(
          <rect key={i} x={dots[i*2]} y={dots[i*2+1]} width="4" height="4" rx="0.6" fill="rgba(244,236,221,0.45)"/>
        ))}
        <rect x="2" y="2" width="76" height="3" fill="url(#scanGrad2)" opacity="0.75">
          <animate attributeName="y" values="2;76;2" dur="2.2s" repeatCount="indefinite" calcMode="linear"/>
        </rect>
        <defs>
          <linearGradient id="scanGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--teal)" stopOpacity="0"/>
            <stop offset="50%" stopColor="var(--teal)" stopOpacity="1"/>
            <stop offset="100%" stopColor="var(--teal)" stopOpacity="0"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

function CardPreview() {
  return (
    <div className="fg-ccard-wrap" style={{margin:'16px 0'}}>
      <div className="fg-ccard">
        <div className="fg-ccard-shine"/>
        <div className="fg-ccard-top">
          <img src="/logo.svg" alt="GlobalDex" style={{height:16,width:'auto',opacity:0.85}} loading="lazy"/>
          <div className="fg-ccard-chip"/>
        </div>
        <div className="fg-ccard-num">•••• •••• •••• 4821</div>
        <div className="fg-ccard-bot"><span>GLOBALDEX</span><span>12/28</span></div>
      </div>
    </div>
  )
}

function SecurityPreview() {
  const { t } = useLang()
  return (
    <div className="fg-lock-wrap" style={{margin:'16px 0',minHeight:120}}>
      <div className="fg-ring fg-ring-1"/>
      <div className="fg-ring fg-ring-2"/>
      <div className="fg-ring fg-ring-3"/>
      <div className="fg-lock-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="11" width="18" height="11" rx="2" fill="rgba(0,195,166,0.15)" stroke="var(--teal)" strokeWidth="1.5"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="var(--teal)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <div className="fg-badge">{t('features.ui.protected')}</div>
    </div>
  )
}

function FeesPreview() {
  const { t } = useLang()
  return (
    <div className="fg-rate-card" style={{margin:'16px 0'}}>
      <div className="fg-rate-live"><span className="fg-rate-dot"/>{t('features.ui.liveQuote')}</div>
      <div className="fg-rate-val">
        <span className="fg-rate-label">{RATES[0].label}</span>
        <span className="fg-rate-num">{RATES[0].value}</span>
      </div>
      <div className="fg-rate-note">{t('features.ui.feeIncluded')}</div>
    </div>
  )
}

function StakingPreview() {
  const BARS = [42,58,35,70,55,80,65]
  const coin = APY_COINS[0]
  return (
    <div className="fg-stake-ui" style={{margin:'16px 0'}}>
      <div className="fg-stake-bars" aria-hidden="true">
        {BARS.map((h,i)=>(
          <div key={i} className="fg-stake-bar" style={{'--bh':`${h}%`,'--bd':`${i*80}ms`}}/>
        ))}
      </div>
      <div className="fg-stake-info">
        <img src={SRC(coin.id)} width={22} height={22} alt={coin.sym} loading="lazy"/>
        <span className="fg-stake-sym">{coin.sym}</span>
        <span className="fg-stake-apy">{coin.apy}% <em>APY</em></span>
      </div>
    </div>
  )
}

function PasskeyPreview() {
  const { t } = useLang()
  return (
    <div className="fg-fp-wrap" style={{margin:'16px 0'}}>
      <div className="fg-faceid-container fg-faceid-container--auth">
        <img src="/face-id.svg" alt="" className="fg-faceid-img" aria-hidden="true" width="80" height="80"/>
      </div>
      <div className="fg-fp-badge fg-fp-badge--ok">{t('features.ui.authenticated')}</div>
    </div>
  )
}

/* helper: monta o título com a segunda linha em teal */
function FeatureTitle({ a, b }) {
  return <>{a}<br/><span className="teal">{b}</span></>
}

/* ── Main export ── */
export default function FeaturesBento() {
  const { t } = useLang()
  const [modal, setModal] = useState(null)
  const close = () => setModal(null)

  // monta as props de um modal a partir das chaves de tradução
  const f = (key) => ({
    eyebrowLabel: t(`features.${key}.label`),
    title: <FeatureTitle a={t(`features.${key}.titleA`)} b={t(`features.${key}.titleB`)} />,
    desc: t(`features.${key}.desc`),
    navPath: t(`features.${key}.nav`),
    steps: t(`features.${key}.steps`),
  })

  return (
    <>
      <section id="features" className="fg-section">
        <div className="fg-grid">
          <GlobalCell   onOpen={() => setModal('global')}   />
          <SwapCell     onOpen={() => setModal('swap')}     />
          <SendCell     onOpen={() => setModal('send')}     />
          <ReceiveCell  onOpen={() => setModal('receive')}  />
          <CardCell     onOpen={() => setModal('card')}     />
          <SecurityCell onOpen={() => setModal('security')} />
          <FeesCell     onOpen={() => setModal('fees')}     />
          <StakingCell  onOpen={() => setModal('staking')}  />
          <PasskeyCell  onOpen={() => setModal('passkey')}  />
        </div>
      </section>

      <FeatureModal open={modal === 'global'}   onClose={close} eyebrowIcon={<IconGlobe/>}       {...f('global')}   preview={<GlobalPreview/>}  />
      <FeatureModal open={modal === 'swap'}     onClose={close} eyebrowIcon={<IconSwap/>}        {...f('swap')}     preview={<SwapPreview/>}    />
      <FeatureModal open={modal === 'send'}     onClose={close} eyebrowIcon={<IconSend/>}        {...f('send')}     preview={<SendPreview/>}    />
      <FeatureModal open={modal === 'receive'}  onClose={close} eyebrowIcon={<IconReceive/>}     {...f('receive')}  preview={<ReceivePreview/>} />
      <FeatureModal open={modal === 'card'}     onClose={close} eyebrowIcon={<IconCard/>}        {...f('card')}     preview={<CardPreview/>}    />
      <FeatureModal open={modal === 'security'} onClose={close} eyebrowIcon={<IconShield/>}      {...f('security')} preview={<SecurityPreview/>}/>
      <FeatureModal open={modal === 'fees'}     onClose={close} eyebrowIcon={<IconDollar/>}      {...f('fees')}     preview={<FeesPreview/>}    />
      <FeatureModal open={modal === 'staking'}  onClose={close} eyebrowIcon={<IconStaking/>}     {...f('staking')}  preview={<StakingPreview/>} />
      <FeatureModal open={modal === 'passkey'}  onClose={close} eyebrowIcon={<IconFingerprint/>} {...f('passkey')}  preview={<PasskeyPreview/>} />
    </>
  )
}

/* ── Envio Global ── */
function GlobalCell({ onOpen }) {
  const { t } = useLang()
  const [hovered, setHovered] = useState(false)
  return (
    <div className="fg-cell fg-global fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      aria-label={t('features.global.label')}
    >
      <span className="fg-label"><IconGlobe /> {t('features.global.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">
        {t('features.global.titleA')}<br /><span className="teal">{t('features.global.titleB')}</span>
      </h3>
      <div className="fg-map-wrap">
        <div className="fg-map-dots" />
        <svg viewBox="0 0 380 160" className="fg-map-svg" aria-hidden="true">
          <path d="M 72,122 Q 190,22 308,75" stroke="rgba(0,195,166,0.35)" strokeWidth="1.5" strokeDasharray="5 5" fill="none" />
          {hovered && (
            <circle r="5" fill="var(--teal)" opacity="0.95">
              <animateMotion path="M 72,122 Q 190,22 308,75" dur="3.5s" repeatCount="indefinite"
                calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.6 1" />
            </circle>
          )}
          <circle cx="72" cy="122" r="5" fill="var(--teal)" />
          {hovered && (
            <circle cx="72" cy="122" r="5" fill="none" stroke="var(--teal)" strokeWidth="1.5" opacity="0.5">
              <animate attributeName="r" values="5;18;5" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
            </circle>
          )}
          <circle cx="308" cy="75" r="5" fill="var(--teal-bright)" />
          {hovered && (
            <circle cx="308" cy="75" r="5" fill="none" stroke="var(--teal-bright)" strokeWidth="1.5" opacity="0.5">
              <animate attributeName="r" values="5;18;5" dur="3s" begin="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" begin="1.5s" repeatCount="indefinite" />
            </circle>
          )}
          <text x="72"  y="142" textAnchor="middle" fill="rgba(244,236,221,0.5)" fontSize="9.5" fontFamily="system-ui">🇧🇷 São Paulo</text>
          <text x="308" y="95"  textAnchor="middle" fill="rgba(244,236,221,0.5)" fontSize="9.5" fontFamily="system-ui">🇦🇪 Dubai</text>
        </svg>
        <div className="fg-notif">
          <span className="fg-notif-dot" />
          {t('features.ui.sentNotif')}
        </div>
      </div>
    </div>
  )
}

/* ── Swap ── */
function SwapCell({ onOpen }) {
  const { t } = useLang()
  const [idx, setIdx]     = useState(0)
  const [phase, setPhase] = useState('idle')
  const [hovered, setHovered] = useState(false)
  const pairRef = useRef(0)

  const SCRIPT = [
    ['idle',           900],
    ['selecting-from', 700],
    ['from-selected',  600],
    ['selecting-to',   700],
    ['done',          1200],
    ['reset',          300],
  ]

  useScriptLoop(hovered, SCRIPT,
    (p) => {
      setPhase(p)
      if (p === 'reset') { pairRef.current = (pairRef.current + 1) % SWAP_PAIRS.length; setIdx(pairRef.current) }
    },
    () => { setPhase('idle'); setIdx(0); pairRef.current = 0 }
  )

  const pair       = SWAP_PAIRS[idx]
  const showFrom   = ['from-selected','selecting-to','done'].includes(phase)
  const showTo     = phase === 'done'
  const fromActive = phase === 'selecting-from'
  const toActive   = phase === 'selecting-to'

  return (
    <div className="fg-cell fg-swap fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconSwap /> {t('features.swap.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.swap.titleA')}<br /><span className="teal">{t('features.swap.titleB')}</span></h3>
      <div className="fg-sw-ui">
        <div className={`fg-sw-field${fromActive ? ' fg-sw-field--active' : ''}`}>
          <span className="fg-sw-field-label">{t('features.ui.swapSend')}</span>
          <div className="fg-sw-field-row">
            <div className="fg-sw-field-val">
              <span className="fg-sw-dash">–</span>
              <span className="fg-sw-amount">{showFrom ? pair.from.sym : '$–'}</span>
            </div>
            <div className={`fg-sw-selector${fromActive ? ' fg-sw-selector--open' : ''}`}>
              {showFrom ? <img src={SRC(pair.from.id)} width={22} height={22} alt={pair.from.sym} loading="lazy" /> : <div className="fg-sw-coin-placeholder" />}
              <div className="fg-sw-sel-info">
                <span className="fg-sw-sel-name">{showFrom ? pair.from.sym : t('features.ui.select')}</span>
                <span className="fg-sw-sel-sub">{showFrom ? pair.from.name : t('features.ui.choose')}</span>
              </div>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
        <div className="fg-sw-divider">
          <div className={`fg-sw-btn${phase === 'done' ? ' fg-sw-btn--done' : ''}`}><IconSwap /></div>
        </div>
        <div className={`fg-sw-field${toActive ? ' fg-sw-field--active' : ''}`}>
          <span className="fg-sw-field-label">{t('features.ui.swapReceive')}</span>
          <div className="fg-sw-field-row">
            <div className="fg-sw-field-val">
              <span className="fg-sw-dash">–</span>
              <span className="fg-sw-amount">{showTo ? pair.to.sym : '$–'}</span>
            </div>
            <div className={`fg-sw-selector${toActive ? ' fg-sw-selector--open' : ''}`}>
              {showTo ? <img src={SRC(pair.to.id)} width={22} height={22} alt={pair.to.sym} loading="lazy" /> : <div className="fg-sw-coin-placeholder" />}
              <div className="fg-sw-sel-info">
                <span className="fg-sw-sel-name">{showTo ? pair.to.sym : t('features.ui.select')}</span>
                <span className="fg-sw-sel-sub">{showTo ? pair.to.name : t('features.ui.choose')}</span>
              </div>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Enviar Cripto ── */
function SendCell({ onOpen }) {
  const { t } = useLang()
  const [phase, setPhase]     = useState('idle')
  const [coinIdx, setCoinIdx] = useState(0)
  const [hovered, setHovered] = useState(false)
  const coinRef = useRef(0)

  const SCRIPT = [
    ['idle',    900],
    ['typing', 1100],
    ['confirm', 700],
    ['done',   1400],
    ['reset',   300],
  ]

  useScriptLoop(hovered, SCRIPT,
    (p) => {
      setPhase(p)
      if (p === 'reset') { coinRef.current = (coinRef.current + 1) % SEND_COINS.length; setCoinIdx(coinRef.current) }
    },
    () => { setPhase('idle'); setCoinIdx(0); coinRef.current = 0 }
  )

  const coin     = SEND_COINS[coinIdx]
  const showAddr = ['typing','confirm','done'].includes(phase)
  const isDone   = phase === 'done'
  const isTyping = phase === 'typing'

  return (
    <div className="fg-cell fg-send fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconSend /> {t('features.send.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.send.titleA')}<br /><span className="teal">{t('features.send.titleB')}</span></h3>
      <div className="fg-send-ui">
        <div className={`fg-send-field${isTyping ? ' fg-send-field--active' : ''}`}>
          <span className="fg-send-field-label">{t('features.ui.address')}</span>
          <span className="fg-send-field-val">
            {showAddr ? coin.addr : <span className="fg-send-placeholder">{t('features.ui.pasteAddress')}</span>}
            {isTyping && <span className="fg-cursor" />}
          </span>
        </div>
        <div className="fg-send-row">
          <div className="fg-send-coin">
            {showAddr ? <img src={SRC(coin.id)} width={18} height={18} alt={coin.sym} loading="lazy" /> : <div className="fg-send-coin-ph" />}
            <span>{showAddr ? coin.sym : '–'}</span>
          </div>
          <button className={`fg-send-btn${isDone ? ' fg-send-btn--done' : ''}`}>
            {isDone ? t('features.ui.sent') : t('features.ui.sendBtn')}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Receber Cripto ── */
function ReceiveCell({ onOpen }) {
  const { t } = useLang()
  const [coinIdx, setCoinIdx] = useState(0)
  const [hovered, setHovered] = useState(false)
  const coinRef = useRef(0)
  const tidRef  = useRef(null)

  useEffect(() => {
    if (!hovered) { clearInterval(tidRef.current); setCoinIdx(0); coinRef.current = 0; return }
    tidRef.current = setInterval(() => {
      coinRef.current = (coinRef.current + 1) % RECEIVE_COINS.length
      setCoinIdx(coinRef.current)
    }, 2800)
    return () => clearInterval(tidRef.current)
  }, [hovered])

  const coin = RECEIVE_COINS[coinIdx]
  const dots = [
    32,4, 38,4, 44,4, 38,10, 44,16, 32,22, 38,22, 44,22,
    4,32, 10,32, 22,32, 32,32, 44,32, 50,32, 66,32, 72,32,
    4,38, 22,38, 28,38, 50,38, 66,38,
    4,44, 16,44, 32,44, 44,44, 60,44, 72,44,
    32,54, 44,54, 66,54, 72,54,
    38,60, 50,60, 60,60,
    32,66, 50,66, 60,66, 72,66,
    38,72, 54,72, 66,72,
  ]

  return (
    <div className="fg-cell fg-receive fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconReceive /> {t('features.receive.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.receive.titleA')}<br /><span className="teal">{t('features.receive.titleB')}</span></h3>
      <div className="fg-qr-wrap">
        <div className="fg-qr-coin" key={coin.sym}>
          <img src={SRC(coin.id)} width={20} height={20} alt={coin.sym} loading="lazy" />
          <span>{coin.sym}</span>
        </div>
        <svg viewBox="0 0 80 80" className="fg-qr-svg" aria-hidden="true">
          <rect x="4" y="4" width="22" height="22" rx="2.5" fill="none" stroke="rgba(0,195,166,0.7)" strokeWidth="1.8"/>
          <rect x="9" y="9" width="12" height="12" rx="1" fill="rgba(0,195,166,0.55)"/>
          <rect x="54" y="4" width="22" height="22" rx="2.5" fill="none" stroke="rgba(0,195,166,0.7)" strokeWidth="1.8"/>
          <rect x="59" y="9" width="12" height="12" rx="1" fill="rgba(0,195,166,0.55)"/>
          <rect x="4" y="54" width="22" height="22" rx="2.5" fill="none" stroke="rgba(0,195,166,0.7)" strokeWidth="1.8"/>
          <rect x="9" y="59" width="12" height="12" rx="1" fill="rgba(0,195,166,0.55)"/>
          {Array.from({ length: dots.length / 2 }, (_, i) => (
            <rect key={i} x={dots[i*2]} y={dots[i*2+1]} width="4" height="4" rx="0.6" fill="rgba(244,236,221,0.45)" />
          ))}
          {hovered && (
            <rect x="2" y="2" width="76" height="3" fill="url(#scanGrad)" opacity="0.75">
              <animate attributeName="y" values="2;76;2" dur="2.2s" repeatCount="indefinite" calcMode="linear"/>
            </rect>
          )}
          <defs>
            <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--teal)" stopOpacity="0"/>
              <stop offset="50%" stopColor="var(--teal)" stopOpacity="1"/>
              <stop offset="100%" stopColor="var(--teal)" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}

/* ── Cartão ── */
function CardCell({ onOpen }) {
  const { t } = useLang()
  return (
    <div className="fg-cell fg-card-cell fg-cell--clickable"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconCard /> {t('features.card.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.card.titleA')}<br /><span className="teal">{t('features.card.titleB')}</span></h3>
      <div className="fg-ccard-wrap">
        <div className="fg-ccard">
          <div className="fg-ccard-shine" />
          <div className="fg-ccard-top">
            <img src="/logo.svg" alt="GlobalDex" style={{ height: 16, width: 'auto', opacity: 0.85 }} loading="lazy" />
            <div className="fg-ccard-chip" />
          </div>
          <div className="fg-ccard-num">•••• •••• •••• 4821</div>
          <div className="fg-ccard-bot"><span>GLOBALDEX</span><span>12/28</span></div>
        </div>
      </div>
    </div>
  )
}

/* ── Segurança ── */
function SecurityCell({ onOpen }) {
  const { t } = useLang()
  return (
    <div className="fg-cell fg-security fg-cell--clickable"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconShield /> {t('features.security.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.security.titleA')}<br /><span className="teal">{t('features.security.titleB')}</span></h3>
      <div className="fg-lock-wrap">
        <div className="fg-ring fg-ring-1" />
        <div className="fg-ring fg-ring-2" />
        <div className="fg-ring fg-ring-3" />
        <div className="fg-lock-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" fill="rgba(0,195,166,0.15)" stroke="var(--teal)" strokeWidth="1.5" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="var(--teal)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="fg-badge">{t('features.ui.protected')}</div>
      </div>
    </div>
  )
}

/* ── Taxas ── */
function FeesCell({ onOpen }) {
  const { t } = useLang()
  const [idx, setIdx]     = useState(0)
  const [vis, setVis]     = useState(true)
  const [hovered, setHovered] = useState(false)
  const idxRef = useRef(0)
  const tidRef = useRef(null)

  useEffect(() => {
    if (!hovered) { clearInterval(tidRef.current); setIdx(0); setVis(true); idxRef.current = 0; return }
    tidRef.current = setInterval(() => {
      setVis(false)
      setTimeout(() => {
        idxRef.current = (idxRef.current + 1) % RATES.length
        setIdx(idxRef.current)
        setVis(true)
      }, 250)
    }, 2800)
    return () => clearInterval(tidRef.current)
  }, [hovered])

  return (
    <div className="fg-cell fg-fees fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconDollar /> {t('features.fees.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.fees.titleA')}<br /><span className="teal">{t('features.fees.titleB')}</span></h3>
      <div className="fg-rate-card">
        <div className="fg-rate-live"><span className="fg-rate-dot" />{t('features.ui.liveQuote')}</div>
        <div className="fg-rate-val" style={{ opacity: vis ? 1 : 0, transition: 'opacity 0.2s' }}>
          <span className="fg-rate-label">{RATES[idx].label}</span>
          <span className="fg-rate-num">{RATES[idx].value}</span>
        </div>
        <div className="fg-rate-note">{t('features.ui.feeIncluded')}</div>
      </div>
    </div>
  )
}

/* ── Staking ── */
function StakingCell({ onOpen }) {
  const { t } = useLang()
  const [idx, setIdx]     = useState(0)
  const [vis, setVis]     = useState(true)
  const [hovered, setHovered] = useState(false)
  const [barKey, setBarKey]   = useState(0)
  const idxRef = useRef(0)
  const tidRef = useRef(null)

  useEffect(() => {
    if (!hovered) { clearInterval(tidRef.current); setIdx(0); setVis(true); idxRef.current = 0; return }
    setBarKey(k => k + 1)
    tidRef.current = setInterval(() => {
      setVis(false)
      setTimeout(() => {
        idxRef.current = (idxRef.current + 1) % APY_COINS.length
        setIdx(idxRef.current)
        setVis(true)
      }, 280)
    }, 2600)
    return () => clearInterval(tidRef.current)
  }, [hovered])

  const coin = APY_COINS[idx]
  const BARS = [42, 58, 35, 70, 55, 80, 65]

  return (
    <div className="fg-cell fg-staking fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconStaking /> {t('features.staking.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.staking.titleA')}<br /><span className="teal">{t('features.staking.titleB')}</span></h3>
      <div className="fg-stake-ui">
        <div className="fg-stake-bars" aria-hidden="true">
          {BARS.map((h, i) => (
            <div key={`${barKey}-${i}`} className="fg-stake-bar" style={{ '--bh': `${h}%`, '--bd': `${i * 80}ms` }} />
          ))}
        </div>
        <div className="fg-stake-info" style={{ opacity: vis ? 1 : 0, transition: 'opacity 0.25s' }}>
          <img src={SRC(coin.id)} width={22} height={22} alt={coin.sym} loading="lazy" />
          <span className="fg-stake-sym">{coin.sym}</span>
          <span className="fg-stake-apy">{coin.apy}% <em>APY</em></span>
        </div>
      </div>
    </div>
  )
}

/* ── Passkey ── */
function PasskeyCell({ onOpen }) {
  const { t } = useLang()
  const [auth, setAuth]   = useState(false)
  const [hovered, setHovered] = useState(false)
  const tidRef = useRef(null)

  useEffect(() => {
    if (!hovered) { clearTimeout(tidRef.current); setAuth(false); return }
    tidRef.current = setTimeout(() => setAuth(true), 1600)
    return () => clearTimeout(tidRef.current)
  }, [hovered])

  return (
    <div className="fg-cell fg-passkey fg-cell--clickable"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
    >
      <span className="fg-label"><IconFingerprint /> {t('features.passkey.label')}</span>
      <div className="fg-cell-click-hint">{t('features.ui.seeMore')}</div>
      <h3 className="fg-heading">{t('features.passkey.titleA')}<br /><span className="teal">{t('features.passkey.titleB')}</span></h3>
      <div className="fg-fp-wrap">
        <div className={`fg-faceid-container${auth ? ' fg-faceid-container--auth' : ''}`}>
          <img src="/face-id.svg" alt="" className="fg-faceid-img" aria-hidden="true" width="80" height="80" />
          {hovered && !auth && <div className="fg-faceid-scan" />}
        </div>
        <div className={`fg-fp-badge${auth ? ' fg-fp-badge--ok' : ''}`}>
          {auth ? t('features.ui.authenticated') : t('features.ui.scanning')}
        </div>
      </div>
    </div>
  )
}

/* ── Icons ── */
function IconGlobe() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/></svg>
}
function IconSwap() {
  return <svg width="13" height="13" viewBox="0 0 18 18" fill="none"><path d="M5 3v12M5 15l-3-3M5 15l3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M13 15V3M13 3l-3 3M13 3l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function IconCard() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
}
function IconShield() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
}
function IconDollar() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
}
function IconSend() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function IconReceive() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v14M5 9l7 7 7-7" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 20h18" strokeLinecap="round"/></svg>
}
function IconStaking() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17l5-5 4 4 9-9" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 7h7v7" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function IconFingerprint() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 10a2 2 0 0 0-2 2c0 1.4-.3 2.7-.8 3.8" strokeLinecap="round"/><path d="M12 4a8 8 0 0 1 8 8 16 16 0 0 1-.5 4" strokeLinecap="round"/><path d="M12 4a8 8 0 0 0-8 8 20 20 0 0 0 1.8 8" strokeLinecap="round"/><path d="M12 10a2 2 0 0 1 2 2c0 3-.5 5.5-1.5 7.5" strokeLinecap="round"/><path d="M8.5 8.5A5 5 0 0 0 7 12a17 17 0 0 0 2 8" strokeLinecap="round"/></svg>
}
