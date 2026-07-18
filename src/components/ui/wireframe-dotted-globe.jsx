import { useEffect, useRef, useCallback, useState, memo } from "react"
// cobe é importado dinamicamente dentro do useEffect — só baixa quando o globo
// entra no viewport, não no carregamento inicial da página.

// #00c3a6 → RGB 0-1
const TEAL_RGB = [0, 0.765, 0.651]
const TEAL     = "#00c3a6"

// Static data — defined outside so they're never recreated
const MARKERS = [
  { id: "sp",  location: [-23.43,  -46.47], label: "BRL" },
  { id: "ny",  location: [40.71,   -74.01], label: "USD" },
  { id: "lon", location: [51.51,    -0.13], label: "GBP" },
  { id: "dxb", location: [25.20,    55.27], label: "AED" },
  { id: "sin", location: [1.36,    103.99], label: "SGD" },
  { id: "tky", location: [35.55,   139.78], label: "JPY" },
  { id: "lag", location: [6.52,      3.38], label: "NGN" },
  { id: "mex", location: [19.43,   -99.13], label: "MXN" },
  { id: "jhb", location: [-26.20,   28.00], label: "ZAR" },
  { id: "par", location: [48.85,     2.35], label: "EUR" },
]

const ARCS = [
  { id: "arc-sp-ny",   from: [-23.43, -46.47], to: [40.71,  -74.01], route: "BRL → USD" },
  { id: "arc-ny-lon",  from: [40.71,  -74.01], to: [51.51,   -0.13], route: "USD → GBP" },
  { id: "arc-lon-dxb", from: [51.51,   -0.13], to: [25.20,   55.27], route: "GBP → AED" },
  { id: "arc-dxb-sin", from: [25.20,   55.27], to: [1.36,   103.99], route: "AED → SGD" },
  { id: "arc-sin-tky", from: [1.36,   103.99], to: [35.55,  139.78], route: "SGD → JPY" },
  { id: "arc-lag-lon", from: [6.52,     3.38], to: [51.51,   -0.13], route: "NGN → GBP" },
  { id: "arc-mex-ny",  from: [19.43,  -99.13], to: [40.71,  -74.01], route: "MXN → USD" },
  { id: "arc-sp-par",  from: [-23.43, -46.47], to: [48.85,    2.35], route: "BRL → EUR" },
  { id: "arc-jhb-dxb", from: [-26.20,  28.00], to: [25.20,   55.27], route: "ZAR → AED" },
]

const INITIAL_VALUES = [12450, 8320, 5780, 3100, 9240, 1870, 4560, 6430, 2190]

// Cobe marker/arc config objects — created once
const COBE_MARKERS = MARKERS.map((m) => ({ location: m.location, size: 0.05, id: m.id }))
const COBE_ARCS    = ARCS.map((a) => ({ from: a.from, to: a.to, id: a.id }))

function RotatingEarth({ className = "", speed = 0.003 }) {
  const canvasRef          = useRef(null)
  const pointerInteracting = useRef(null)
  const dragOffset         = useRef({ phi: 0, theta: 0 })
  const phiOffsetRef       = useRef(0)
  const thetaOffsetRef     = useRef(0)
  const isPausedRef        = useRef(false)
  const isVisibleRef       = useRef(false)
  const animationIdRef     = useRef(null)
  const globeRef           = useRef(null)
  const phiRef             = useRef(0.4)
  const intervalRef        = useRef(null)

  const [traffic, setTraffic] = useState(() =>
    ARCS.map((a, i) => ({ id: a.id, route: a.route, value: INITIAL_VALUES[i] ?? 1000 }))
  )

  // ── Traffic ticker — only when visible ───────────────────────────────
  const startInterval = useCallback(() => {
    if (intervalRef.current) return
    intervalRef.current = setInterval(() => {
      setTraffic((prev) =>
        prev.map((t) => ({
          ...t,
          value: Math.max(500, t.value + Math.floor(Math.random() * 1001) - 500),
        }))
      )
    }, 900)
  }, [])

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  // ── RAF loop — only when visible ─────────────────────────────────────
  const animate = useCallback(() => {
    if (!isVisibleRef.current || !globeRef.current) {
      animationIdRef.current = null
      return
    }
    if (!isPausedRef.current) phiRef.current += speed
    globeRef.current.update({
      phi:   phiRef.current + phiOffsetRef.current   + dragOffset.current.phi,
      theta: 0.18          + thetaOffsetRef.current  + dragOffset.current.theta,
    })
    animationIdRef.current = requestAnimationFrame(animate)
  }, [speed])

  const startAnimation = useCallback(() => {
    if (!animationIdRef.current) animate()
  }, [animate])

  const stopAnimation = useCallback(() => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current)
      animationIdRef.current = null
    }
  }, [])

  // ── Pointer interaction ───────────────────────────────────────────────
  const handlePointerDown = useCallback((e) => {
    pointerInteracting.current = { x: e.clientX, y: e.clientY }
    if (canvasRef.current) canvasRef.current.style.cursor = "grabbing"
    isPausedRef.current = true
  }, [])

  const handlePointerUp = useCallback(() => {
    if (pointerInteracting.current !== null) {
      phiOffsetRef.current   += dragOffset.current.phi
      thetaOffsetRef.current += dragOffset.current.theta
      dragOffset.current = { phi: 0, theta: 0 }
    }
    pointerInteracting.current = null
    if (canvasRef.current) canvasRef.current.style.cursor = "grab"
    setTimeout(() => { isPausedRef.current = false }, 1400)
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      if (pointerInteracting.current !== null) {
        dragOffset.current = {
          phi:   (e.clientX - pointerInteracting.current.x) / 300,
          theta: (e.clientY - pointerInteracting.current.y) / 1000,
        }
      }
    }
    window.addEventListener("pointermove", onMove,          { passive: true })
    window.addEventListener("pointerup",   handlePointerUp, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup",   handlePointerUp)
    }
  }, [handlePointerUp])

  // ── Globe init + IntersectionObserver ────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const isMobile   = window.innerWidth < 768
    const mapSamples = isMobile ? 6000 : 12000

    // cobe carregado dinamicamente — só baixa quando o globo entra no viewport
    async function init(width) {
      if (width === 0 || globeRef.current) return
      const { default: createGlobe } = await import('cobe')

      globeRef.current = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width,
        height:          width,
        phi:             0.4,
        theta:           0.18,
        dark:            1,
        diffuse:         1.3,
        mapSamples,
        mapBrightness:   9,
        baseColor:       [1, 1, 1],
        markerColor:     TEAL_RGB,
        glowColor:       [0, 0.38, 0.33],
        markerElevation: 0.02,
        markers:         COBE_MARKERS,
        arcs:            COBE_ARCS,
        arcColor:        TEAL_RGB,
        arcWidth:        0.7,
        arcHeight:       0.28,
        opacity:         0.9,
        onRender:        () => {},   // no-op; we drive via our own RAF
      })

      setTimeout(() => { if (canvas) canvas.style.opacity = "1" })
    }

    // IntersectionObserver — inicia cobe só quando visível, pausa quando sai da tela
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisibleRef.current = true
          startAnimation()
          startInterval()
        } else {
          isVisibleRef.current = false
          stopAnimation()
          stopInterval()
        }
      },
      { threshold: 0.05 }
    )

    // ResizeObserver fornece contentRect.width sem triggerar layout read (sem reflow)
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 0
      if (w > 0 && !globeRef.current) { ro.disconnect(); init(w) }
    })
    ro.observe(canvas)

    observer.observe(canvas)

    return () => {
      ro.disconnect()
      observer.disconnect()
      stopAnimation()
      stopInterval()
      if (globeRef.current) {
        globeRef.current.destroy()
        globeRef.current = null
      }
    }
  }, [speed, startAnimation, stopAnimation, startInterval, stopInterval])

  // ── Teal spinning pyramid ─────────────────────────────────────────────
  const pyramidFaceStyle = useCallback((nth) => {
    const transforms = [
      "rotateY(0deg) translateZ(4px) rotateX(19.5deg)",
      "rotateY(120deg) translateZ(4px) rotateX(19.5deg)",
      "rotateY(240deg) translateZ(4px) rotateX(19.5deg)",
      "rotateX(-90deg) rotateZ(60deg) translateY(4px)",
    ]
    const shades = [TEAL, "#00a891", "#007d6b", "#004d42"]
    return {
      position:        "absolute",
      left:            -0.5,
      top:              0,
      width:            0,
      height:           0,
      borderLeft:      "6.5px solid transparent",
      borderRight:     "6.5px solid transparent",
      borderBottom:    `13px solid ${shades[nth]}`,
      transformOrigin: "center bottom",
      transform:        transforms[nth],
    }
  }, [])

  const anchorLabelBase = {
    position:      "absolute",
    bottom:        "anchor(top)",
    left:          "anchor(center)",
    translate:     "-50% 0",
    pointerEvents: "none",
    willChange:    "opacity",   // GPU-composited opacity — sem repaint
    transition:    "opacity 0.3s",
  }

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ aspectRatio: "1 / 1" }}
    >
      <style>{`
        @keyframes pyramid-spin {
          from { transform: rotateX(20deg) rotateY(0deg); }
          to   { transform: rotateX(20deg) rotateY(360deg); }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        style={{
          width:         "100%",
          height:        "100%",
          cursor:        "grab",
          opacity:        0,
          transition:    "opacity 1.2s ease",
          borderRadius:  "50%",
          touchAction:   "none",
          display:       "block",
          willChange:    "transform",   // GPU layer hint
        }}
      />

      {/* City markers */}
      {MARKERS.map((m) => (
        <div
          key={m.id}
          style={{
            ...anchorLabelBase,
            positionAnchor: `--cobe-${m.id}`,
            display:        "flex",
            flexDirection:  "column",
            alignItems:     "center",
            gap:             6,
            opacity:        `var(--cobe-visible-${m.id}, 0)`,
          }}
        >
          <div style={{
            width:          12,
            height:         12,
            position:       "relative",
            transformStyle: "preserve-3d",
            animation:      "pyramid-spin 4s linear infinite",
          }}>
            {[0, 1, 2, 3].map((n) => (
              <div key={n} style={pyramidFaceStyle(n)} />
            ))}
          </div>
          <span style={{
            fontFamily:    "monospace",
            fontSize:      "0.53rem",
            fontWeight:     700,
            color:         "#052016",
            background:     TEAL,
            padding:       "2px 6px",
            borderRadius:   3,
            letterSpacing: "0.06em",
            whiteSpace:    "nowrap",
            boxShadow:     "0 1px 8px rgba(0,195,166,0.55)",
          }}>
            {m.label}
          </span>
        </div>
      ))}

      {/* Arc transfer labels */}
      {traffic.map((t) => (
        <div
          key={t.id}
          style={{
            ...anchorLabelBase,
            positionAnchor: `--cobe-arc-${t.id}`,
            fontFamily:     "monospace",
            fontSize:       "0.48rem",
            fontWeight:      600,
            color:          "#052016",
            background:      TEAL,
            padding:        "2px 8px",
            borderRadius:    4,
            whiteSpace:     "nowrap",
            opacity:        `var(--cobe-visible-arc-${t.id}, 0)`,
          }}
        >
          {t.route} · ${t.value.toLocaleString("pt-BR")}
        </div>
      ))}
    </div>
  )
}

export default memo(RotatingEarth)
