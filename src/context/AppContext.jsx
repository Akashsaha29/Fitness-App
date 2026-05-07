import React, { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { defaultUser } from '../data/userProfile.js'
import { todayISO, blankEntry } from '../utils/tracking.js'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('forge:user:v1', defaultUser)
  const [entries, setEntries] = useLocalStorage('forge:entries:v1', [])
  const [activeScreen, setActiveScreen] = useLocalStorage('forge:screen:v1', 'home')

  /** Get or create today's entry. */
  const getTodayEntry = () => {
    const iso = todayISO()
    const found = entries.find((e) => e.date === iso)
    if (found) return found
    return { ...blankEntry(), date: iso }
  }

  /** Save today's entry — upsert. */
  const saveTodayEntry = (patch) => {
    const iso = todayISO()
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.date === iso)
      if (idx === -1) return [...prev, { ...blankEntry(), date: iso, ...patch }]
      const next = [...prev]
      next[idx] = { ...next[idx], ...patch }
      return next
    })
  }

  /** Save any entry by date. */
  const saveEntry = (date, patch) => {
    setEntries((prev) => {
      const idx = prev.findIndex((e) => e.date === date)
      if (idx === -1) return [...prev, { ...blankEntry(), date, ...patch }]
      const next = [...prev]
      next[idx] = { ...next[idx], ...patch }
      return next
    })
  }

  const resetTracking = () => setEntries([])

  const value = useMemo(
    () => ({
      user,
      setUser,
      entries,
      setEntries,
      getTodayEntry,
      saveTodayEntry,
      saveEntry,
      resetTracking,
      activeScreen,
      setActiveScreen
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, entries, activeScreen]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
