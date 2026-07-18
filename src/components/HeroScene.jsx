import { useEffect, useRef } from 'react'

// Background video substitui o Spline — sem WebGL runtime, sem .splinecode
// (eram a maior fonte de TBT: ~26 000 ms). O vídeo começa a carregar só após
// o browser ficar idle para não competir com o LCP (h1 + fonts).
export default function HeroScene() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Respeita "reduzir movimento": não carrega/reproduz o vídeo.
    // O CSS mostra o hero-poster como fundo estático nesse caso.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Não carregar em conexões muito lentas ou data-saver
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    if (conn && (conn.saveData || ['slow-2g', '2g'].includes(conn.effectiveType))) return

    // Atribui o src só após idle — o h1 (LCP) já pintou antes disso
    const assign = () => {
      if (video.src) return
      // WebM (VP9) é ~40% menor — browsers modernos usam primeiro; Safari usa o MP4
      const canWebM = video.canPlayType('video/webm; codecs="vp9"') !== ''
      video.src = canWebM ? '/hero-bg.webm' : '/hero-bg.mp4'
      video.load()
      video.play().catch(() => {})
    }

    let id
    if ('requestIdleCallback' in window) {
      id = requestIdleCallback(assign, { timeout: 2000 })
    } else {
      id = setTimeout(assign, 300)
    }

    return () => {
      if ('cancelIdleCallback' in window) cancelIdleCallback(id)
      else clearTimeout(id)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className="hero-scene-video"
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    >
      <track kind="captions" />
    </video>
  )
}
