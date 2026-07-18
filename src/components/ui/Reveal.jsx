import { useEffect, useRef } from 'react'

// Scroll-reveal — IntersectionObserver nativo, zero framer-motion.
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  once = true,
  as: Tag = 'div',
  className,
  style,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--reveal-delay', `${delay}s`)
    el.style.setProperty('--reveal-y', `${y}px`)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          if (once) observer.disconnect()
        } else if (!once) {
          el.classList.remove('revealed')
        }
      },
      { rootMargin: '-80px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay, y, once])

  return (
    <Tag
      ref={ref}
      className={['reveal-wrap', className].filter(Boolean).join(' ')}
      style={style}
    >
      {children}
    </Tag>
  )
}
