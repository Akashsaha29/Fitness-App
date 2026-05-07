// Pure helpers — no React, no DOM.

export const todayISO = () => new Date().toISOString().slice(0, 10)

export const formatDateShort = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export const dayOfWeekShort = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { weekday: 'short' })

/**
 * Build a blank tracking entry for one day.
 */
export const blankEntry = () => ({
  date: todayISO(),
  weightKg: '',
  waistCm: '',
  workoutDone: false,
  workoutDayId: null,
  steps: '',
  waterL: '',
  proteinG: '',
  sleepH: '',
  cigarettes: '',
  notes: ''
})

/**
 * Compute a 0–100 "consistency score" for today.
 * Used in the Today widget on the dashboard.
 */
export const computeDailyScore = (entry, targets) => {
  if (!entry) return 0
  let score = 0
  let weight = 0

  const add = (val, target, w) => {
    if (target === 0 || target === undefined) return
    const ratio = Math.min(Number(val || 0) / target, 1)
    score += ratio * w
    weight += w
  }

  // workout = chunky weight, the rest are smaller
  if (entry.workoutDone) score += 30
  weight += 30

  add(entry.proteinG, targets.proteinG, 20)
  add(entry.steps * 1000, targets.stepsK * 1000, 15)
  add(entry.waterL, targets.waterL, 10)
  add(entry.sleepH, targets.sleepH, 15)

  // Smoking: invert — fewer cigarettes = more score (10 max)
  const cigsW = 10
  const cigPenalty = Math.min(Number(entry.cigarettes || 0) / 5, 1)
  score += (1 - cigPenalty) * cigsW
  weight += cigsW

  return Math.round((score / weight) * 100)
}

/**
 * Compute a 7-day rolling score from history.
 */
export const computeWeekScore = (entries, targets) => {
  if (!entries?.length) return 0
  const last7 = entries.slice(-7)
  const total = last7.reduce((sum, e) => sum + computeDailyScore(e, targets), 0)
  return Math.round(total / last7.length)
}

/**
 * Compute weight trend (kg) between earliest and latest entry.
 */
export const computeWeightDelta = (entries) => {
  const filled = entries.filter((e) => e.weightKg && Number(e.weightKg) > 0)
  if (filled.length < 2) return null
  const first = Number(filled[0].weightKg)
  const last = Number(filled[filled.length - 1].weightKg)
  return Math.round((last - first) * 10) / 10
}

/**
 * BMI calculation (informational only).
 */
export const computeBMI = (weightKg, heightCm) => {
  if (!weightKg || !heightCm) return null
  const m = heightCm / 100
  return Math.round((weightKg / (m * m)) * 10) / 10
}

/**
 * Streak — number of consecutive days with workoutDone or score >= 60
 */
export const computeStreak = (entries, targets) => {
  if (!entries?.length) return 0
  const sorted = [...entries].sort((a, b) => (a.date < b.date ? 1 : -1))
  let streak = 0
  for (const e of sorted) {
    const score = computeDailyScore(e, targets)
    if (e.workoutDone || score >= 60) streak += 1
    else break
  }
  return streak
}

/**
 * Get the day's prescribed workout id from the weekly schedule + date.
 */
export const getTodayWorkoutId = (weeklySchedule) => {
  const day = new Date()
    .toLocaleDateString('en-US', { weekday: 'short' })
    .slice(0, 3)
  return weeklySchedule[day] || 'rest'
}
