import React, { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import {
  computeDailyScore,
  computeWeekScore,
  computeStreak,
  computeWeightDelta,
  formatDateShort,
  todayISO
} from '../utils/tracking.js'
import {
  Apple,
  Droplet,
  Footprints,
  Moon,
  Cigarette,
  Target,
  Check,
  Plus,
  Chart
} from '../components/Icons.jsx'
import ProgressRing from '../components/ProgressRing.jsx'

const TrackInput = ({ label, value, onChange, suffix, type = 'number', step = 'any', icon: Icon }) => (
  <label className="surface rounded-2xl p-4 block">
    <div className="flex items-center justify-between mb-2">
      <div className="text-[10px] uppercase tracking-widest text-bone-200/55">{label}</div>
      {Icon && (
        <span className="h-7 w-7 rounded-lg bg-ember-500/15 text-ember-400 flex items-center justify-center">
          <Icon size={14} />
        </span>
      )}
    </div>
    <div className="flex items-baseline gap-2">
      <input
        type={type}
        step={step}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0"
        inputMode="decimal"
        className="bg-transparent w-full font-display text-3xl text-bone-50 placeholder:text-bone-200/25 focus:outline-none"
      />
      {suffix && <span className="text-bone-200/55 text-sm shrink-0">{suffix}</span>}
    </div>
  </label>
)

const SparkBar = ({ entries, accessor, target }) => {
  // Render last 14 days mini bar chart
  const days = useMemo(() => {
    const arr = []
    for (let i = 13; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const iso = d.toISOString().slice(0, 10)
      const e = entries.find((x) => x.date === iso)
      arr.push({ iso, value: Number(e?.[accessor] || 0) })
    }
    return arr
  }, [entries, accessor])

  const max = Math.max(target, ...days.map((d) => d.value), 1)

  return (
    <div className="flex items-end gap-1 h-16">
      {days.map((d, i) => {
        const h = Math.max(2, (d.value / max) * 100)
        const hit = target ? d.value >= target : d.value > 0
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="flex-1 w-full flex items-end">
              <div
                className={`w-full rounded-t-sm transition-all ${
                  hit ? 'bg-ember-500' : 'bg-white/10'
                }`}
                style={{ height: `${h}%` }}
              />
            </div>
            <div className="text-[8px] text-bone-200/40">
              {new Date(d.iso).getDate()}
            </div>
          </div>
        )
      })}
    </div>
  )
}

const Track = () => {
  const { user, entries, getTodayEntry, saveTodayEntry, saveEntry } = useApp()
  const today = getTodayEntry()
  const [historyOpen, setHistoryOpen] = useState(false)

  const dailyScore = computeDailyScore(today, user.targets)
  const weekScore = computeWeekScore(entries, user.targets)
  const streak = computeStreak(entries, user.targets)
  const delta = computeWeightDelta(entries)

  const update = (field) => (val) => saveTodayEntry({ [field]: val })

  // Sorted history newest first
  const history = useMemo(
    () => [...entries].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [entries]
  )

  return (
    <div className="container-fg pt-3 pb-24 stagger">
      <SectionTitle
        eyebrow="Track"
        title="Today's log"
        kicker={`Honesty beats optics. Log everything — even the cigarettes. ${formatDateShort(todayISO())}.`}
      />

      {/* Score header */}
      <div className="surface rounded-2xl p-5 mb-5 flex items-center gap-4 ring-shine relative overflow-hidden">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-ember-500/15 blur-3xl pointer-events-none" />
        <ProgressRing
          value={dailyScore}
          size={106}
          stroke={9}
          label={`${dailyScore}`}
          sub="Today"
        />
        <div className="flex-1 grid grid-cols-3 gap-2">
          <div className="surface-2 rounded-xl py-2 px-2 text-center">
            <div className="text-[9px] uppercase tracking-widest text-bone-200/55">7-day</div>
            <div className="font-display text-xl">{weekScore}</div>
          </div>
          <div className="surface-2 rounded-xl py-2 px-2 text-center">
            <div className="text-[9px] uppercase tracking-widest text-bone-200/55">Streak</div>
            <div className="font-display text-xl">{streak}</div>
          </div>
          <div className="surface-2 rounded-xl py-2 px-2 text-center">
            <div className="text-[9px] uppercase tracking-widest text-bone-200/55">Δ kg</div>
            <div className="font-display text-xl">
              {delta === null ? '—' : `${delta > 0 ? '+' : ''}${delta}`}
            </div>
          </div>
        </div>
      </div>

      {/* Workout completion */}
      <button
        onClick={() => saveTodayEntry({ workoutDone: !today.workoutDone })}
        className={`w-full surface rounded-2xl p-4 flex items-center gap-3 active:scale-[0.99] transition mb-3
          ${today.workoutDone ? 'border-ember-500/40 bg-ember-500/10' : ''}`}
      >
        <span
          className={`h-11 w-11 rounded-xl flex items-center justify-center
            ${today.workoutDone ? 'bg-ember-500 text-white' : 'bg-white/5 text-bone-200/60'}`}
        >
          <Check size={20} />
        </span>
        <div className="flex-1 text-left">
          <div className="font-semibold text-bone-50">
            {today.workoutDone ? 'Workout logged ✓' : 'Mark workout complete'}
          </div>
          <div className="text-xs text-bone-200/65">
            {today.workoutDone ? 'Nice work. See you tomorrow.' : 'Tap once you finish today’s session.'}
          </div>
        </div>
      </button>

      {/* Grid of inputs */}
      <div className="grid grid-cols-2 gap-3">
        <TrackInput
          label="Body weight"
          value={today.weightKg}
          onChange={update('weightKg')}
          suffix="kg"
          icon={Target}
        />
        <TrackInput
          label="Waist"
          value={today.waistCm}
          onChange={update('waistCm')}
          suffix="cm"
          icon={Target}
        />
        <TrackInput
          label="Protein"
          value={today.proteinG}
          onChange={update('proteinG')}
          suffix={`/ ${user.targets.proteinG} g`}
          icon={Apple}
        />
        <TrackInput
          label="Steps"
          value={today.steps}
          onChange={update('steps')}
          suffix={`/ ${user.targets.stepsK * 1000}`}
          icon={Footprints}
        />
        <TrackInput
          label="Water"
          value={today.waterL}
          onChange={update('waterL')}
          suffix={`/ ${user.targets.waterL} L`}
          icon={Droplet}
        />
        <TrackInput
          label="Sleep"
          value={today.sleepH}
          onChange={update('sleepH')}
          suffix={`/ ${user.targets.sleepH} h`}
          icon={Moon}
        />
        <TrackInput
          label="Cigarettes"
          value={today.cigarettes}
          onChange={update('cigarettes')}
          suffix="today"
          icon={Cigarette}
        />
        <div className="surface rounded-2xl p-4">
          <div className="text-[10px] uppercase tracking-widest text-bone-200/55 mb-2">
            Quick water +
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[0.25, 0.5, 1].map((v) => (
              <button
                key={v}
                onClick={() =>
                  saveTodayEntry({
                    waterL: Number(((Number(today.waterL) || 0) + v).toFixed(2))
                  })
                }
                className="ghost-btn !py-2 !px-2 !text-xs"
              >
                +{v} L
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="surface rounded-2xl p-4 mt-3">
        <div className="text-[10px] uppercase tracking-widest text-bone-200/55 mb-2">
          Daily note
        </div>
        <textarea
          rows={3}
          value={today.notes || ''}
          onChange={(e) => saveTodayEntry({ notes: e.target.value })}
          placeholder="How did training feel? Cravings? Sleep? One sentence is enough."
          className="bg-transparent w-full text-sm text-bone-100/90 placeholder:text-bone-200/30 focus:outline-none resize-none"
        />
      </div>

      {/* Trend snapshots */}
      <SectionTitle
        eyebrow="14-day pulse"
        title="Trends"
        kicker="Bars hit the orange when you reach the day's target."
      />
      <div className="surface rounded-2xl p-4 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold text-bone-50 text-sm">Steps</div>
          <span className="chip bg-white/5 text-bone-200/75">{user.targets.stepsK}k goal</span>
        </div>
        <SparkBar entries={entries} accessor="steps" target={user.targets.stepsK * 1000} />
      </div>
      <div className="surface rounded-2xl p-4 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold text-bone-50 text-sm">Protein (g)</div>
          <span className="chip bg-white/5 text-bone-200/75">{user.targets.proteinG} g goal</span>
        </div>
        <SparkBar entries={entries} accessor="proteinG" target={user.targets.proteinG} />
      </div>
      <div className="surface rounded-2xl p-4 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold text-bone-50 text-sm">Body weight</div>
          <span className="chip bg-white/5 text-bone-200/75">target {user.targetWeightKg} kg</span>
        </div>
        <SparkBar entries={entries} accessor="weightKg" target={user.weightKg} />
      </div>

      {/* History */}
      <SectionTitle
        eyebrow="Measurements log"
        title="Every day, on the record"
      />
      <button
        onClick={() => setHistoryOpen((o) => !o)}
        className="ghost-btn w-full mb-3"
      >
        {historyOpen ? 'Hide history' : `Show full history (${history.length} days)`}
      </button>

      {historyOpen && (
        <div className="surface rounded-2xl divide-y divide-white/5 overflow-hidden">
          {history.length === 0 && (
            <div className="p-6 text-center text-sm text-bone-200/60">
              No entries yet. Today will be your first.
            </div>
          )}
          {history.map((e) => {
            const score = computeDailyScore(e, user.targets)
            return (
              <div key={e.date} className="px-4 py-3 grid grid-cols-5 gap-2 items-center">
                <div className="col-span-2">
                  <div className="font-mono text-xs text-bone-200/70">{e.date}</div>
                  <div className="text-[10px] uppercase tracking-widest text-bone-200/45">
                    {e.workoutDone ? 'Trained' : 'Rest / skipped'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-[9px] uppercase tracking-widest text-bone-200/55">kg</div>
                  <div className="font-display text-base">{e.weightKg || '—'}</div>
                </div>
                <div className="text-center">
                  <div className="text-[9px] uppercase tracking-widest text-bone-200/55">P</div>
                  <div className="font-display text-base">{e.proteinG || '—'}</div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] uppercase tracking-widest text-bone-200/55">Score</div>
                  <div className={`font-display text-base ${score >= 70 ? 'text-ember-300' : 'text-bone-50'}`}>
                    {score}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Track
