import { useState, useEffect, useCallback } from 'react'

/**
 * useLocalStorage — reactive useState mirrored to localStorage.
 * Safe against quota errors and JSON parse failures.
 */
export const useLocalStorage = (key, initial) => {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw === null) return initial
      return JSON.parse(raw)
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* ignore quota issues */
    }
  }, [key, value])

  // setter that supports both value and updater fn
  const update = useCallback((next) => {
    setValue((prev) => (typeof next === 'function' ? next(prev) : next))
  }, [])

  return [value, update]
}
