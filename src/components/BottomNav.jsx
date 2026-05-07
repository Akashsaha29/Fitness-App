import React from 'react'
import { Home, Dumbbell, Apple, Chart, User } from './Icons.jsx'
import { useApp } from '../context/AppContext.jsx'

const tabs = [
  { id: 'home',    label: 'Today',   Icon: Home },
  { id: 'workout', label: 'Train',   Icon: Dumbbell },
  { id: 'diet',    label: 'Diet',    Icon: Apple },
  { id: 'track',   label: 'Track',   Icon: Chart },
  { id: 'profile', label: 'Profile', Icon: User }
]

const BottomNav = () => {
  const { activeScreen, setActiveScreen } = useApp()

  return (
    <nav
      role="navigation"
      aria-label="Main"
      className="fixed bottom-0 left-0 right-0 z-40 safe-bottom
                 bg-ink-950/85 backdrop-blur-xl border-t border-white/5"
    >
      <div className="mx-auto max-w-3xl grid grid-cols-5">
        {tabs.map(({ id, label, Icon }) => {
          const active = activeScreen === id
          return (
            <button
              key={id}
              onClick={() => {
                setActiveScreen(id)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="relative flex flex-col items-center gap-1 py-2.5 px-1 transition active:scale-95"
              aria-current={active ? 'page' : undefined}
            >
              {active && (
                <span className="absolute top-0 h-0.5 w-8 bg-ember-500 rounded-full" />
              )}
              <Icon
                size={22}
                className={active ? 'text-ember-400' : 'text-bone-200/70'}
              />
              <span
                className={`text-[10px] font-semibold tracking-wider uppercase ${
                  active ? 'text-ember-400' : 'text-bone-200/60'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
