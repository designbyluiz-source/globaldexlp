import { useEffect, useRef } from 'react'

// Counter animado — IntersectionObserver nativo, zero framer-motion.
export default function Counter({
  value,
  duration = 1800,
  prefix = '',
  suffix = '',
  decimals = 0,
}) {
  const spanRef    = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = spanRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) return
        startedRef.current = true
        observer.disconnect()

        let raf
        const start = performance.now()
        const tick = (now) => {
          const t       = Math.min((now - start) / duration, 1)
          const eased   = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
          const display = value * eased
          el.textContent = prefix + display.toLocaleString('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) + suffix
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
      },
      { rootMargin: '-60px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration, prefix, suffix, decimals])

  return (
    <span ref={spanRef}>
      {prefix}{value.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  )
}
