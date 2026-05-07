import React from 'react'
import { Flame, Settings } from './Icons.jsx'
import { useApp } from '../context/AppContext.jsx'

const Header = () => {
  const { user, setActiveScreen, activeScreen } = useApp()

  return (
    <header className="sticky top-0 z-30 bg-ink-950/75 backdrop-blur-xl border-b border-white/5 safe-top">
      <div className="container-fg flex items-center justify-between py-3">
        <button
          onClick={() => setActiveScreen('home')}
          className="flex items-center gap-2.5 active:scale-95 transition"
        >
          <span className="h-9 w-9 rounded-xl bg-ember-500/15 border border-ember-500/30 flex items-center justify-center">
            <Flame size={18} className="text-ember-400" />
          </span>
          <div className="leading-tight text-left">
            <div className="font-display text-lg tracking-[0.18em] text-bone-50">FORGE</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-bone-200/55">
              8 week transformation
            </div>
          </div>
        </button>

        <button
          onClick={() => setActiveScreen('profile')}
          aria-label="Profile and settings"
          className={`h-10 w-10 rounded-xl border flex items-center justify-center
            transition active:scale-95
            ${
              activeScreen === 'profile'
                ? 'bg-ember-500/15 border-ember-500/40 text-ember-400'
                : 'bg-white/5 border-white/10 text-bone-200/80 hover:bg-white/10'
            }`}
        >
          <Settings size={18} />
        </button>
      </div>
    </header>
  )
}

export default Header
