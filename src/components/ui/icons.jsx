// Lightweight inline icon set (stroke = currentColor). Keeps the bundle tiny.
const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const IconAt = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.9 7.9" />
  </svg>
)

export const IconBolt = (p) => (
  <svg {...base} {...p}>
    <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z" />
  </svg>
)

export const IconShield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
    <path d="m9.5 12 1.8 1.8 3.4-3.6" />
  </svg>
)

export const IconFingerprint = (p) => (
  <svg {...base} {...p}>
    <path d="M12 11c0 4-1 6-2 8" />
    <path d="M8 8a5 5 0 0 1 8 3c0 4-1 6-1 7" />
    <path d="M5 11a7 7 0 0 1 12-5" />
    <path d="M11 11c0 5-1 7-2 9" />
  </svg>
)

export const IconEye = (p) => (
  <svg {...base} {...p}>
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const IconGlobe = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
  </svg>
)

export const IconSwap = (p) => (
  <svg {...base} {...p}>
    <path d="M4 8h13l-3-3M20 16H7l3 3" />
  </svg>
)

export const IconLock = (p) => (
  <svg {...base} {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <circle cx="12" cy="15.5" r="1.3" />
  </svg>
)

export const IconChart = (p) => (
  <svg {...base} {...p}>
    <path d="M4 19V5M4 19h16" />
    <path d="m7 14 3.5-3.5L13 13l4-5" />
  </svg>
)

export const IconCoins = (p) => (
  <svg {...base} {...p}>
    <ellipse cx="9" cy="7" rx="6" ry="3" />
    <path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3" />
    <ellipse cx="15" cy="14" rx="6" ry="3" />
    <path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </svg>
)

export const IconCard = (p) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M2.5 9.5h19" />
    <path d="M6 14.5h4" />
  </svg>
)

export const IconArrow = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 6.5" />
  </svg>
)

// Filled brand glyphs (use fill, not stroke)
export const IconApple = ({ width = 24, height = 24, ...p }) => (
  <svg viewBox="0 0 24 24" width={width} height={height} fill="currentColor" {...p}>
    <path d="M16.365 1.43c0 1.14-.46 2.2-1.2 2.99-.79.84-2.06 1.49-3.16 1.4-.13-1.12.43-2.31 1.13-3.05.79-.83 2.16-1.45 3.23-1.34zM20.9 17.06c-.55 1.27-.82 1.84-1.53 2.97-.99 1.56-2.39 3.52-4.12 3.54-1.53.02-1.93-1.01-4.02-1-2.09.01-2.53 1.02-4.06 1.01-1.73-.02-3.05-1.78-4.04-3.34C-.07 16.96-1.05 11.08 1.5 7.87 2.69 6.29 4.6 5.29 6.42 5.29c1.85 0 3.01 1.02 4.54 1.02 1.48 0 2.38-1.02 4.52-1.02 1.62 0 3.34.88 4.56 2.4-4.01 2.2-3.36 7.91.86 9.37z" />
  </svg>
)

export const IconGooglePlay = ({ width = 24, height = 24, ...p }) => (
  <svg viewBox="0 0 24 24" width={width} height={height} fill="currentColor" {...p}>
    <path d="M4 2.6c0-.79.85-1.28 1.53-.88l14.02 8.4c.66.4.66 1.36 0 1.76L5.53 20.28c-.68.4-1.53-.09-1.53-.88V2.6z" />
  </svg>
)
