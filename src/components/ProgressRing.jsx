import React from 'react'

/**
 * ProgressRing — circular progress with a subtle gradient stroke.
 *
 * @param {number} value 0–100
 * @param {number} size  diameter in px
 * @param {number} stroke
 * @param {string} label center label
 * @param {string} sub   center sublabel
 */
const ProgressRing = ({
  value = 0,
  size = 132,
  stroke = 10,
  label = '',
  sub = ''
}) => {
  const v = Math.max(0, Math.min(100, value))
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (v / 100) * circ

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="ring-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#FFA45A" />
            <stop offset="100%" stopColor="#F25C05" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ring-grad)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.4,0,0.2,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="font-display text-3xl text-bone-50">{label}</div>
        {sub && <div className="text-[10px] uppercase tracking-widest text-bone-200/60 mt-0.5">{sub}</div>}
      </div>
    </div>
  )
}

export default ProgressRing
