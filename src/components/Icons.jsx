// Inline SVG icon set so we avoid extra deps.
// Each icon accepts size (number) and className.

import React from 'react'

const baseProps = (size = 20, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className
})

export const Flame = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17c1.4 0 2.4-1.1 2.4-2.5 0-2-3-3-1.4-7 .6 4 4 4 4 7a4.9 4.9 0 0 1-9.8 0c0-2.6 2.5-3.6 1.6-7 1 .6 2 2 2 3.5 0 1-.3 1.5-1.3 3z" />
  </svg>
)

export const Dumbbell = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M2 12h2M22 12h-2M5 8v8M19 8v8M8 6v12M16 6v12M5 10h11" />
  </svg>
)

export const Apple = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 7c-1-2-3-3-5-2-2 1-3 4-2 6 1 3 3 7 7 7s6-4 7-7c1-2 0-5-2-6-2-1-4 0-5 2z" />
    <path d="M12 7V4M12 4c0-1 1-2 2-2" />
  </svg>
)

export const Target = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
)

export const Calendar = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 3v4M16 3v4" />
  </svg>
)

export const Play = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" />
  </svg>
)

export const Chart = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M3 3v18h18" />
    <path d="M7 14l3-4 4 3 5-7" />
  </svg>
)

export const User = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
  </svg>
)

export const Cigarette = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="2" y="13" width="14" height="3" rx="1" />
    <path d="M16 14h2M19 14h1M16 11c0-2 2-2 2-4M19 11c0-2 1-2 1-3" />
  </svg>
)

export const Droplet = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />
  </svg>
)

export const Moon = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M21 12a9 9 0 1 1-9-9 7 7 0 0 0 9 9z" />
  </svg>
)

export const Footprints = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 9c0-2 1-4 3-4s2 2 2 4-1 4-3 4-2-2-2-4z" />
    <path d="M14 5c2 0 3 2 3 4s-1 4-3 4-2-2-2-4 0-4 2-4z" />
    <path d="M4 17c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2z" />
    <path d="M14 19c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2z" />
  </svg>
)

export const Check = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <polyline points="4 12 10 18 20 6" />
  </svg>
)

export const Plus = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const ArrowRight = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
)

export const ChevronDown = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

export const ChevronRight = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <polyline points="9 6 15 12 9 18" />
  </svg>
)

export const Bolt = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)

export const Shield = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3l8 3v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-3z" />
  </svg>
)

export const Cup = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 4h12l-1 13a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3L5 4z" />
    <path d="M17 7h2a3 3 0 0 1 0 6h-1.5" />
  </svg>
)

export const Mail = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <polyline points="3 7 12 13 21 7" />
  </svg>
)

export const Settings = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
)

export const Home = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M3 11l9-8 9 8" />
    <path d="M5 10v10h14V10" />
  </svg>
)

export const Sparkle = ({ size, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
  </svg>
)
