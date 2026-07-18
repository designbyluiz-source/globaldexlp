import { useEffect, useState, useRef } from 'react'
import { IconCard, IconCoins } from './ui/icons.jsx'
import { useLang } from '../i18n/LanguageProvider.jsx'

/* Reconstrução das telas do app (Figma) + animação em loop:
   1) busca por @  2) digitar valor  3) confirmar dados
   4) segurar para confirmar (@ de progresso)  5) transferência enviada */

const C = {
  field: '#262626',
  pill: '#3a3a3a',
  avatar: '#2b2b2b',
  teal: '#00c3a6',
  handle: '#8c8c8c',
  divider: '#2a2a2a',
  key: '#4a4a4a',
  keySpecial: '#333333',
  muted: '#9a9a9a',
  green: '#8bc34a',
}

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

const KEYFRAMES = `
@keyframes demo-enter {
  from { opacity: 0; transform: translateX(34px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes faceid-pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.45; }
}
@keyframes draw-check {
  to { stroke-dashoffset: 0; }
}
@keyframes ripple {
  from { transform: scale(0); opacity: 0.5; }
  to   { transform: scale(2.4); opacity: 0; }
}
@keyframes scale-in {
  from { transform: scale(0); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}
@keyframes fadein {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes fill-bar {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes ph-scale-in {
  from { opacity: 0; transform: scale(0.96); }
  to   { opacity: 1; transform: scale(1); }
}
`

function StatusBar() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 22px 4px',
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>9:41</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="17" height="11" viewBox="0 0 17 11" fill="#fff">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3" fill="none" stroke="#fff" opacity="0.5" />
          <rect x="2" y="2" width="17" height="8" rx="1.5" fill="#fff" />
        </svg>
      </div>
    </div>
  )
}

function Header({ title, showBack = true, right = null }) {
  const Side = ({ children }) => (
    <span style={{ width: 22, display: 'grid', placeItems: 'center' }}>{children}</span>
  )
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '8px 16px 16px', flexShrink: 0 }}>
      <Side>
        {showBack && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        )}
      </Side>
      <span style={{ flex: 1, textAlign: 'center', fontSize: 15, fontWeight: 600 }}>{title}</span>
      <Side>{right}</Side>
    </div>
  )
}

function UserRow({ truncate }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          background: C.avatar,
          display: 'grid',
          placeItems: 'center',
          fontSize: 18,
          fontWeight: 700,
          color: '#fff',
          flexShrink: 0,
        }}
      >
        @
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            color: C.teal,
            fontWeight: 700,
            fontSize: 14.5,
            lineHeight: 1.25,
            ...(truncate
              ? { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 180 }
              : {}),
          }}
        >
          João dos Santos
        </div>
        <div style={{ color: C.handle, fontSize: 12.5 }}>@joaodossantos</div>
      </div>
    </div>
  )
}

function Keyboard({ active }) {
  const keyBase = {
    height: 30,
    borderRadius: 5,
    background: C.key,
    display: 'grid',
    placeItems: 'center',
    fontSize: 14,
    color: '#fff',
    boxShadow: '0 1px 0 rgba(0,0,0,0.4)',
    transition: 'background 0.12s',
  }
  return (
    <div style={{ marginTop: 'auto', padding: '6px 4px 10px', background: '#1c1c1c' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '4px 4px 10px', fontSize: 13, color: '#eee' }}>
        {['joao', 'joão', 'joaquim'].map((s, i) => (
          <span key={s} style={{ flex: 1, textAlign: 'center', borderLeft: i ? '1px solid #333' : 'none' }}>
            {s}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7, padding: '0 5px' }}>
        {ROWS.map((row, ri) => (
          <div
            key={ri}
            style={{
              display: 'grid',
              gridTemplateColumns: ri === 2 ? '1.5fr repeat(7, 1fr) 1.5fr' : `repeat(${row.length}, 1fr)`,
              gap: 5,
              padding: ri === 1 ? '0 14px' : 0,
            }}
          >
            {ri === 2 && (
              <div style={{ ...keyBase, background: C.keySpecial }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M12 4l7 7h-4v6h-6v-6H5l7-7z" /></svg>
              </div>
            )}
            {row.split('').map((k) => (
              <div key={k} style={{ ...keyBase, background: active === k ? C.teal : C.key, color: active === k ? '#04130f' : '#fff' }}>
                {k}
              </div>
            ))}
            {ri === 2 && (
              <div style={{ ...keyBase, background: C.keySpecial }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M20 6H9l-5 6 5 6h11a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1z" /><path d="M14 10l4 4M18 10l-4 4" /></svg>
              </div>
            )}
          </div>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: '52px 44px 1fr 70px', gap: 5 }}>
          <div style={{ ...keyBase, background: C.keySpecial, fontSize: 12 }}>123</div>
          <div style={{ ...keyBase, background: C.keySpecial }}>☺</div>
          <div style={{ ...keyBase, fontSize: 13 }}>space</div>
          <div style={{ ...keyBase, background: C.keySpecial, fontSize: 13 }}>return</div>
        </div>
      </div>
    </div>
  )
}

function Keypad({ pressed }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', rowGap: 14, padding: '14px 30px 22px', marginTop: 'auto' }}>
      {keys.map((k, i) => (
        <div key={i} style={{ display: 'grid', placeItems: 'center', height: 44, fontSize: 24, color: '#fff' }}>
          {k === 'del' ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6"><path d="M20 6H9l-5 6 5 6h11a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1z" /><path d="M14 10l4 4M18 10l-4 4" /></svg>
          ) : (
            <span
              style={{
                width: 46,
                height: 46,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                background: pressed === k && k !== '' ? 'rgba(0,195,166,0.22)' : 'transparent',
                transition: 'background 0.12s',
              }}
            >
              {k}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

// Placeholder para fluxos ainda sem telas (cartão cripto, staking).
function Placeholder({ flow }) {
  const { t } = useLang()
  const map = {
    card: { icon: <IconCard width={46} height={46} />, title: t('demo.cardTitle') },
    staking: { icon: <IconCoins width={46} height={46} />, title: t('demo.stakingTitle') },
  }
  const p = map[flow] || map.card
  return (
    <div
      key={flow}
      className="demo-scr"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 30px',
        fontFamily: 'Inter, sans-serif',
        animation: 'ph-scale-in 0.4s ease forwards',
      }}
    >
      <div className="ph-tile">{p.icon}</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginTop: 18 }}>{p.title}</div>
      <div style={{ fontSize: 13, color: C.muted, marginTop: 6 }}>{t('demo.comingSoon')}</div>
    </div>
  )
}

// Fluxo do cartão cripto (Apple Pay): cartão sobe → Face ID → Done.
function CardFlow({ step }) {
  const { t } = useLang()
  // Track previous step to generate a unique key for the card image so the
  // translateY transition fires on every step change.
  const cardY = step === 0 ? 165 : 28

  return (
    <div style={{ position: 'absolute', inset: 0, fontFamily: 'Inter, sans-serif' }}>
      {step === 0 && (
        <div
          style={{
            position: 'absolute',
            top: 22,
            right: 22,
            textAlign: 'right',
            animation: 'fadein 0.3s ease forwards',
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 600, color: '#fff', lineHeight: 1.25 }}>
            Double Click
            <br />
            to Pay
          </div>
        </div>
      )}

      <img
        src="/cartao.svg"
        alt={t('demo.cardAlt')}
        className="pay-card"
        style={{
          transform: `translateY(${cardY}px)`,
          transition: 'transform 0.55s cubic-bezier(0.17,0.67,0.35,1.15)',
          opacity: 1,
        }}
      />

      <div style={{ position: 'absolute', left: 0, right: 0, top: 212, display: 'grid', placeItems: 'center' }}>
        {step === 1 && (
          <div
            key="face"
            style={{
              display: 'grid',
              placeItems: 'center',
              gap: 14,
              animation: 'fadein 0.3s ease forwards',
            }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke={C.teal}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ animation: 'faceid-pulse 1.2s ease-in-out infinite' }}
            >
              <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
              <path d="M9 10v1.5M15 10v1.5" />
              <path d="M12 10.5v3l-1.2 1" />
              <path d="M9 15.5c1.2 1 4.8 1 6 0" />
            </svg>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#fff' }}>Face ID</div>
          </div>
        )}
        {step === 2 && (
          <div
            key="done"
            style={{
              display: 'grid',
              placeItems: 'center',
              gap: 14,
              animation: 'scale-in 0.4s cubic-bezier(0.17,0.67,0.35,1.15) forwards',
            }}
          >
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <circle cx="28" cy="28" r="25" stroke="#3a86ff" strokeWidth="2.5" />
              <path
                d="M17 28.5l7.5 7.5L40 20"
                stroke="#3a86ff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 50,
                  strokeDashoffset: 50,
                  animation: 'draw-check 0.4s ease 0.15s forwards',
                }}
              />
            </svg>
            <div style={{ fontSize: 17, fontWeight: 600, color: '#9a9a9a' }}>Done</div>
          </div>
        )}
      </div>
    </div>
  )
}

// Fluxo de staking: digitar valor → confirmar (segure → cofre) → criado.
function VaultIcon() {
  return (
    <svg width="94" height="94" viewBox="0 0 64 64" fill="none" stroke="#00c3a6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="9" width="50" height="42" rx="7" />
      <rect x="13" y="15" width="38" height="30" rx="4.5" />
      <circle cx="32" cy="30" r="5.2" fill="#00c3a6" stroke="none" />
      <path d="M32 24.8v-6M32 35.2v6M26.8 30h-6M37.2 30h6" />
      <path d="M18 51v4M46 51v4" />
    </svg>
  )
}

function StkCell({ label, value, teal }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '12px 14px' }}>
      <div style={{ fontSize: 11.5, color: C.muted }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4, color: teal ? C.teal : '#fff' }}>{value}</div>
    </div>
  )
}

function StakingFlow() {
  const { t } = useLang()
  const [step, setStep] = useState('amount')
  const [amount, setAmount] = useState('0')
  const [padKey, setPadKey] = useState(null)
  const [holding, setHolding] = useState(false)

  useEffect(() => {
    let cancelled = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const frames = [
      { k: '1', v: '1' },
      { k: '0', v: '10' },
      { k: '0', v: '100' },
      { k: '0', v: '1.000' },
    ]
    async function run() {
      while (!cancelled) {
        setStep('amount'); setAmount('0'); setPadKey(null); setHolding(false)
        await wait(800)
        for (const f of frames) {
          if (cancelled) return
          setPadKey(f.k)
          setAmount(f.v)
          setTimeout(() => setPadKey((p) => (p === f.k ? null : p)), 160)
          await wait(330)
        }
        await wait(650)
        setStep('confirm')
        await wait(1600)
        if (cancelled) return
        setHolding(true)
        await wait(1650)
        if (cancelled) return
        setStep('success')
        await wait(2800)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [])

  const active = amount !== '0'

  return (
    <>
      {step === 'amount' && (
        <div key="s-amount" className="demo-scr demo-scr-enter">
          <Header title={t('demo.enterAmount')} />
          <div style={{ padding: '8px 20px 0', textAlign: 'center' }}>
            <div style={{ fontSize: 34, fontWeight: 500, color: active ? '#fff' : '#cfcfcf' }}>
              $ {amount}
              <span className="demo-cursor" style={{ height: '1.4em' }} />
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 10 }}>{t('demo.amountRange')}</div>
            <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 4 }}>{t('demo.balanceAvailable')} R$ 1.000,00</div>
            <p style={{ fontSize: 11, color: C.muted, marginTop: 16, lineHeight: 1.5, textAlign: 'left' }}>
              {t('demo.buyOrder')}
            </p>
            <p style={{ fontSize: 11, color: C.muted, marginTop: 8, lineHeight: 1.5, textAlign: 'left' }}>
              {t('demo.rateVary')}
            </p>
          </div>
          <div style={{ padding: '0 18px', marginTop: 'auto' }}>
            <div style={{ height: 50, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 15, color: active ? '#04130f' : 'rgba(255,255,255,0.5)', background: active ? 'linear-gradient(180deg,#1fe6c6,#00c3a6)' : 'linear-gradient(180deg,#234b44,#1b332f)', transition: 'all 0.3s ease' }}>
              {t('demo.continue')}
            </div>
          </div>
          <Keypad pressed={padKey} />
        </div>
      )}

      {step === 'confirm' && (
        <div key="s-confirm" className="demo-scr demo-scr-enter">
          <Header title={t('demo.confirmStaking')} />
          <div style={{ padding: '4px 20px 0' }}>
            <div style={{ fontSize: 12.5, color: C.muted }}>{t('demo.contractValue')}</div>
            <div style={{ fontSize: 25, fontWeight: 700, marginTop: 2 }}>R$ 1.000,00</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 20 }}>
              <StkCell label={t('demo.duration')} value={t('demo.months6')} />
              <StkCell label={t('demo.timeRemaining')} value={t('demo.months6')} teal />
              <StkCell label={t('demo.value')} value="$ 1.000,00" />
              <StkCell label={t('demo.protocol')} value={t('demo.audited')} teal />
            </div>
            <div style={{ marginTop: 18 }}>
              <div style={{ fontSize: 12, color: C.muted }}>{t('demo.termsAcceptDate')}</div>
              <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>19/06/26 às 17:21 · versão 1.1.0</div>
            </div>
          </div>
          <div style={{ padding: '0 18px 20px', marginTop: 'auto' }}>
            <div style={{ height: 52, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 15, color: '#04130f', background: 'linear-gradient(180deg,#1fe6c6,#00c3a6)' }}>
              {t('demo.holdToConfirm')}
            </div>
          </div>

          {holding && (
            <div
              className="hold-overlay"
              style={{ animation: 'fadein 0.25s ease forwards' }}
            >
              <div style={{ animation: 'scale-in 0.4s cubic-bezier(0.17,0.67,0.35,1.15) forwards' }}>
                <VaultIcon />
              </div>
              <div style={{ marginTop: 22, color: '#fff', fontSize: 14, fontWeight: 500 }}>{t('demo.creatingStaking')}</div>
            </div>
          )}
        </div>
      )}

      {step === 'success' && (
        <div key="s-success" className="demo-scr demo-scr-enter" style={{ background: '#1e1e1e' }}>
          <Header
            title={t('demo.stakingCreated')}
            showBack={false}
            right={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>}
          />
          <div style={{ padding: '6px 16px 18px', flex: 1, display: 'flex' }}>
            <div className="receipt">
              <div className="receipt-body">
                <div
                  className="receipt-badge"
                  style={{ animation: 'scale-in 0.4s cubic-bezier(0.17,0.67,0.35,1.15) 0.12s both' }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', lineHeight: 1.18, margin: '18px 0 24px' }}>{t('demo.stakingSuccess')}</div>
                <div style={{ fontSize: 13, color: C.muted }}>{t('demo.contractValue')}</div>
                <div style={{ fontSize: 21, fontWeight: 700, marginTop: 3, marginBottom: 18 }}>$ 1.000,00</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <StkCell label={t('demo.duration')} value={t('demo.months6')} />
                  <StkCell label={t('demo.timeRemaining')} value={t('demo.months6')} teal />
                </div>
              </div>
              <div style={{ flex: 1 }} />
              <div className="receipt-perf"><div className="receipt-dash" /></div>
              <div className="receipt-stub">
                <div style={{ height: 50, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 15, color: '#04130f', background: 'linear-gradient(180deg,#1fe6c6,#00c3a6)' }}>{t('demo.receipt')}</div>
                <div style={{ height: 50, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 15, color: C.teal, background: '#fff' }}>{t('demo.close')}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default function AtTransferDemo({ flow = 'transfer' }) {
  const { t } = useLang()
  const rootRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { rootMargin: '0px 0px -15% 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const [screen, setScreen] = useState('search')
  const [typed, setTyped] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [tapResult, setTapResult] = useState(false)
  const [kbKey, setKbKey] = useState(null)
  const [amount, setAmount] = useState('0,00')
  const [padKey, setPadKey] = useState(null)
  const [tapContinue, setTapContinue] = useState(false)
  const [holding, setHolding] = useState(false)
  const [cardStep, setCardStep] = useState(0)

  useEffect(() => {
    if (!inView || flow !== 'transfer') return
    let cancelled = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const amountFrames = [
      { k: '1', v: '0,01' },
      { k: '2', v: '0,12' },
      { k: '0', v: '1,20' },
      { k: '0', v: '12,00' },
      { k: '0', v: '120,00' },
    ]

    async function run() {
      while (!cancelled) {
        setScreen('search'); setTyped(''); setShowResult(false); setTapResult(false)
        setKbKey(null); setAmount('0,00'); setPadKey(null); setTapContinue(false); setHolding(false)
        await wait(750)

        const full = '@joao'
        for (let i = 1; i <= full.length; i++) {
          if (cancelled) return
          setTyped(full.slice(0, i))
          const ch = full[i - 1]
          if (/[a-z]/.test(ch)) {
            setKbKey(ch)
            setTimeout(() => setKbKey((p) => (p === ch ? null : p)), 130)
          }
          await wait(190)
        }
        await wait(430)
        setShowResult(true)
        await wait(1050)
        setTapResult(true)
        await wait(620)
        if (cancelled) return

        setScreen('amount')
        await wait(950)
        for (const f of amountFrames) {
          if (cancelled) return
          setPadKey(f.k)
          setAmount(f.v)
          setTimeout(() => setPadKey((p) => (p === f.k ? null : p)), 160)
          await wait(300)
        }
        await wait(500)
        setTapContinue(true)
        await wait(900)
        if (cancelled) return

        setScreen('confirm')
        setHolding(false)
        await wait(1500)
        setHolding(true) // segure para confirmar → @ de progresso
        await wait(1550)
        if (cancelled) return

        setScreen('success')
        await wait(2600)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [inView, flow])

  // fluxo do cartão cripto (estilo Apple Pay): apresentar → Face ID → Done
  useEffect(() => {
    if (!inView || flow !== 'card') return
    let cancelled = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    async function run() {
      while (!cancelled) {
        setCardStep(0)
        await wait(1900)
        if (cancelled) return
        setCardStep(1)
        await wait(1700)
        if (cancelled) return
        setCardStep(2)
        await wait(2100)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [inView, flow])

  const amountActive = amount !== '0,00'

  return (
    <div className="demo-phone" ref={rootRef}>
      <style>{KEYFRAMES}</style>
      <div className="demo-notch" />
      <div className="demo-screen">
        <StatusBar />
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          {flow === 'transfer' ? (
            <>
              {/* 1 — busca por @ */}
              {screen === 'search' && (
                <div key="search" className="demo-scr demo-scr-enter">
                  <Header title={t('demo.enterKey')} />
                  <div style={{ padding: '0 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 50, padding: '0 8px 0 16px', borderRadius: 14, background: C.field, border: `1.5px solid ${C.teal}` }}>
                      <span style={{ flex: 1, fontSize: 15, color: '#fff' }}>
                        {typed}
                        <span className="demo-cursor" />
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#e5e5e5', background: C.pill, padding: '6px 12px', borderRadius: 9 }}>{t('demo.paste')}</span>
                      <span style={{ display: 'grid', placeItems: 'center', width: 30 }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#cfcfcf" strokeWidth="1.8" strokeLinecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /></svg>
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: '22px 22px 0', minHeight: 70 }}>
                    {showResult && (
                      <div
                        style={{
                          position: 'relative',
                          borderRadius: 12,
                          padding: 6,
                          margin: -6,
                          animation: 'fadein 0.35s ease forwards',
                        }}
                      >
                        <UserRow />
                        {tapResult && (
                          <>
                            <span
                              style={{
                                position: 'absolute',
                                left: 8,
                                top: '50%',
                                width: 44,
                                height: 44,
                                marginTop: -22,
                                borderRadius: '50%',
                                background: 'rgba(0,195,166,0.4)',
                                animation: 'ripple 0.6s ease-out forwards',
                              }}
                            />
                            <div
                              style={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: 12,
                                background: 'rgba(0,195,166,0.1)',
                                animation: 'fadein 0.3s ease forwards',
                              }}
                            />
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  <Keyboard active={kbKey} />
                </div>
              )}

              {/* 2 — digitar valor */}
              {screen === 'amount' && (
                <div key="amount" className="demo-scr demo-scr-enter">
                  <Header title={t('demo.enterAmount')} />
                  <div style={{ padding: '4px 18px 0' }}>
                    <UserRow />
                    <div style={{ height: 1, background: C.divider, margin: '20px 0' }} />
                    <div style={{ textAlign: 'center', color: '#fff', fontSize: 14, marginTop: 14 }}>{t('demo.enterAmountToSend')}</div>
                    <div style={{ textAlign: 'center', marginTop: 12 }}>
                      <span style={{ fontSize: 34, fontWeight: 500, color: amountActive ? '#fff' : '#cfcfcf' }}>R$ {amount}</span>
                      <span className="demo-cursor" style={{ height: '1.4em' }} />
                    </div>
                    <div style={{ textAlign: 'center', color: C.muted, fontSize: 12, marginTop: 8 }}>{t('demo.balanceAvailable')} R$ 8.420,00</div>
                    <div style={{ position: 'relative', marginTop: 24, height: 52, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 15, color: amountActive ? '#04130f' : 'rgba(255,255,255,0.5)', background: amountActive ? 'linear-gradient(180deg,#1fe6c6,#00c3a6)' : 'linear-gradient(180deg,#234b44,#1b332f)', overflow: 'hidden', transition: 'all 0.3s ease' }}>
                      {t('demo.continue')}
                      {tapContinue && (
                        <span
                          style={{
                            position: 'absolute',
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.35)',
                            animation: 'ripple 0.7s ease-out forwards',
                          }}
                        />
                      )}
                    </div>
                  </div>
                  <Keypad pressed={padKey} />
                </div>
              )}

              {/* 3 + 4 — confirmar dados / segurar para confirmar */}
              {screen === 'confirm' && (
                <div key="confirm" className="demo-scr demo-scr-enter">
                  <Header title={t('demo.confirmData')} />
                  <div style={{ textAlign: 'center', marginTop: 14 }}>
                    <div style={{ fontSize: 25, fontWeight: 600, color: '#cfcfcf', lineHeight: 1.12 }}>{t('demo.confirmThe')}</div>
                    <div style={{ fontSize: 17, color: '#8c8c8c', marginTop: 2 }}>{t('demo.sendDetails')}</div>
                  </div>
                  <div style={{ padding: '0 22px', marginTop: 30, display: 'flex', flexDirection: 'column', gap: 15 }}>
                    <div>
                      <div style={{ fontSize: 12.5, color: C.muted }}>{t('demo.amountLabel')}</div>
                      <div style={{ fontSize: 25, fontWeight: 700, marginTop: 2 }}>R$ 120,00</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 8 }}>{t('demo.toLabel')}</div>
                      <UserRow />
                      <div style={{ marginTop: 12 }}>
                        <div style={{ fontSize: 13, color: '#e5e5e5' }}>***.970.959-**</div>
                        <div style={{ fontSize: 12, color: C.muted }}>{t('demo.bankName')}</div>
                      </div>
                    </div>
                    <div style={{ height: 1, background: C.divider }} />
                    <div>
                      <div style={{ fontSize: 12.5, color: C.muted, marginBottom: 4 }}>{t('demo.recipientBank')}</div>
                      <div style={{ fontSize: 12.5, color: C.muted }}>AG 0001 | CC 441874224</div>
                    </div>
                  </div>
                  <div style={{ padding: '0 18px 20px', marginTop: 'auto' }}>
                    <div style={{ position: 'relative', overflow: 'hidden', height: 52, borderRadius: 14, display: 'grid', placeItems: 'center', background: 'linear-gradient(180deg,#1fe6c6,#00c3a6)' }}>
                      {holding && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '100%',
                            background: '#0a7459',
                            transformOrigin: 'left',
                            animation: 'fill-bar 1.4s ease-in-out forwards',
                          }}
                        />
                      )}
                      <span style={{ position: 'relative', zIndex: 1, fontWeight: 600, fontSize: 15, color: holding ? '#eafff8' : '#04130f' }}>
                        {holding ? t('demo.confirming') : t('demo.holdToConfirm')}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 5 — transferência enviada */}
              {screen === 'success' && (
                <div key="success" className="demo-scr demo-scr-enter" style={{ background: '#1e1e1e' }}>
                  <Header
                    title={t('demo.transferSent')}
                    showBack={false}
                    right={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>}
                  />
                  <div style={{ padding: '6px 16px 18px', flex: 1, display: 'flex' }}>
                    <div className="receipt">
                      <div className="receipt-body">
                        <div
                          className="receipt-badge"
                          style={{ animation: 'scale-in 0.4s cubic-bezier(0.17,0.67,0.35,1.15) 0.12s both' }}
                        >
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </div>
                        <div style={{ fontSize: 25, fontWeight: 700, textAlign: 'center', lineHeight: 1.18, margin: '18px 0 26px' }}>{t('demo.transferSuccess')}</div>
                        <div style={{ fontSize: 13, color: C.muted }}>{t('demo.sent')}</div>
                        <div style={{ fontSize: 21, fontWeight: 700, marginTop: 3 }}>R$ 120,00</div>
                        <div style={{ fontSize: 13, color: C.muted, marginTop: 18, marginBottom: 9 }}>{t('demo.toWallet')}</div>
                        <UserRow truncate />
                      </div>
                      <div style={{ flex: 1 }} />
                      <div className="receipt-perf"><div className="receipt-dash" /></div>
                      <div className="receipt-stub">
                        <div style={{ height: 50, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 15, color: '#04130f', background: 'linear-gradient(180deg,#1fe6c6,#00c3a6)' }}>{t('demo.receipt')}</div>
                        <div style={{ height: 50, borderRadius: 14, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 15, color: C.teal, background: '#fff' }}>{t('demo.close')}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : flow === 'card' ? (
            <CardFlow step={cardStep} />
          ) : flow === 'staking' ? (
            <StakingFlow />
          ) : (
            <Placeholder flow={flow} />
          )}
        </div>
      </div>
    </div>
  )
}
