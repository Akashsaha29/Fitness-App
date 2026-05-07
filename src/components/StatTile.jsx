import React from 'react'

const StatTile = ({ icon: Icon, label, value, suffix, accent = 'ember', sub }) => (
  <div className="surface p-4 rounded-2xl">
    <div className="flex items-center justify-between mb-2.5">
      <div className="text-[10px] uppercase tracking-widest text-bone-200/55">
        {label}
      </div>
      {Icon && (
        <span
          className={`h-7 w-7 rounded-lg flex items-center justify-center
            ${accent === 'ember' ? 'bg-ember-500/15 text-ember-400' : 'bg-white/5 text-bone-200/80'}`}
        >
          <Icon size={14} />
        </span>
      )}
    </div>
    <div className="flex items-baseline gap-1">
      <span className="stat-num">{value}</span>
      {suffix && <span className="text-bone-200/60 text-sm">{suffix}</span>}
    </div>
    {sub && <div className="text-[11px] text-bone-200/55 mt-1">{sub}</div>}
  </div>
)

export default StatTile
