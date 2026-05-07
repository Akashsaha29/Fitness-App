import React, { useMemo } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { workoutPlan, weeklySchedule } from '../data/workoutPlan.js'
import { dailyMealStructure } from '../data/dietPlan.js'
import { calorieTargets } from '../data/userProfile.js'
import {
  computeDailyScore,
  computeWeekScore,
  computeStreak,
  computeWeightDelta,
  getTodayWorkoutId,
  todayISO
} from '../utils/tracking.js'
import {
  Dumbbell,
  Apple,
  Droplet,
  Footprints,
  Flame,
  Bolt,
  ArrowRight,
  Cigarette,
  Moon,
  Target,
  Sparkle
} from '../components/Icons.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import StatTile from '../components/StatTile.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

const Home = () => {
  const { user, entries, setActiveScreen, getTodayEntry, saveTodayEntry } = useApp()
  const today = getTodayEntry()
  const todayWorkoutId = getTodayWorkoutId(weeklySchedule)
  const todayWorkout = workoutPlan.find((d) => d.id === todayWorkoutId)

  const dailyScore = useMemo(
    () => computeDailyScore(today, user.targets),
    [today, user.targets]
  )
  const weekScore = useMemo(
    () => computeWeekScore(entries, user.targets),
    [entries, user.targets]
  )
  const streak = useMemo(
    () => computeStreak(entries, user.targets),
    [entries, user.targets]
  )
  const delta = useMemo(() => computeWeightDelta(entries), [entries])

  const startISO = user.startDateISO
  const dayNumber = useMemo(() => {
    const ms = new Date(todayISO()) - new Date(startISO)
    const d = Math.floor(ms / (1000 * 60 * 60 * 24)) + 1
    return Math.max(1, Math.min(56, d))
  }, [startISO])
  const weekNumber = Math.ceil(dayNumber / 7)

  const greet = () => {
    const h = new Date().getHours()
    if (h < 5) return 'Late one,'
    if (h < 12) return 'Morning,'
    if (h < 17) return 'Afternoon,'
    return 'Evening,'
  }

  const proteinPct = Math.min(
    100,
    Math.round(((Number(today.proteinG) || 0) / user.targets.proteinG) * 100)
  )
  const stepsPct = Math.min(
    100,
    Math.round(((Number(today.steps) || 0) / (user.targets.stepsK * 1000)) * 100)
  )
  const waterPct = Math.min(
    100,
    Math.round(((Number(today.waterL) || 0) / user.targets.waterL) * 100)
  )

  const isTrainingDay = todayWorkoutId !== 'rest'
  const calorieTarget = isTrainingDay ? calorieTargets.trainingDay : calorieTargets.restDay

  return (
    <div className="container-fg pt-3 pb-24 stagger">
      {/* HERO */}
      <div className="surface rounded-2xl p-5 relative overflow-hidden bg-gradient-to-br from-ink-900 via-ink-900 to-ink-850 ring-shine">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ember-500/15 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-bone-200/60 text-xs">{greet()}</div>
              <h1 className="display-h text-3xl text-bone-50">{user.name}.</h1>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Day</div>
              <div className="font-display text-2xl text-ember-400">
                {dayNumber}
                <span className="text-bone-200/40 text-sm">/56</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55 mt-0.5">
                Week {weekNumber} of 8
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <ProgressRing
              value={dailyScore}
              size={116}
              stroke={9}
              label={`${dailyScore}`}
              sub="Today"
            />
            <div className="flex-1 grid grid-cols-2 gap-2">
              <div className="surface-2 rounded-xl px-3 py-2">
                <div className="text-[10px] uppercase tracking-widest text-bone-200/55">7-day</div>
                <div className="font-display text-2xl text-bone-50">{weekScore}</div>
              </div>
              <div className="surface-2 rounded-xl px-3 py-2">
                <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Streak</div>
                <div className="font-display text-2xl text-bone-50 flex items-center gap-1">
                  {streak}
                  <Flame size={16} className="text-ember-400" />
                </div>
              </div>
              <div className="surface-2 rounded-xl px-3 py-2 col-span-2">
                <div className="text-[10px] uppercase tracking-widest text-bone-200/55">
                  Weight trend
                </div>
                <div className="font-display text-2xl text-bone-50 flex items-baseline gap-2">
                  {delta === null ? '—' : `${delta > 0 ? '+' : ''}${delta} kg`}
                  <span className="text-xs text-bone-200/55 font-sans">
                    target {user.targetWeightKg} kg
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveScreen('track')}
            className="ember-btn w-full mt-5"
          >
            Log today’s tracking
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* TODAY'S WORKOUT */}
      <SectionTitle
        eyebrow="Today’s session"
        title={isTrainingDay ? `${todayWorkout.name} day` : 'Active rest day'}
        kicker={
          isTrainingDay
            ? todayWorkout.subtitle
            : 'Walk 8k+ steps. Eat clean. Sleep early. Recovery is when you grow.'
        }
      />

      {isTrainingDay ? (
        <div
          className={`surface rounded-2xl p-5 relative overflow-hidden bg-gradient-to-br ${todayWorkout.color}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="chip bg-ember-500/15 text-ember-300 mb-2">
                <Dumbbell size={12} /> {todayWorkout.duration} min
              </div>
              <h3 className="display-h text-2xl text-bone-50 leading-tight">
                {todayWorkout.name}
              </h3>
              <p className="text-sm text-bone-200/70 mt-1 max-w-prose">
                {todayWorkout.notes}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="surface-2 rounded-xl py-2.5">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Lifts</div>
              <div className="font-display text-xl">{todayWorkout.exercises.length}</div>
            </div>
            <div className="surface-2 rounded-xl py-2.5">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Sets</div>
              <div className="font-display text-xl">
                {todayWorkout.exercises.reduce((s, e) => s + e.sets, 0)}
              </div>
            </div>
            <div className="surface-2 rounded-xl py-2.5">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Rest</div>
              <div className="font-display text-xl">60–90s</div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setActiveScreen('workout')}
              className="ember-btn flex-1"
            >
              Open workout
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() =>
                saveTodayEntry({ workoutDone: !today.workoutDone, workoutDayId: todayWorkout.id })
              }
              className={`ghost-btn ${
                today.workoutDone
                  ? 'border-ember-500/40 text-ember-300 bg-ember-500/10'
                  : ''
              }`}
            >
              {today.workoutDone ? 'Done ✓' : 'Mark done'}
            </button>
          </div>
        </div>
      ) : (
        <div className="surface rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-xl bg-moss-500/15 text-moss-400 flex items-center justify-center">
              <Bolt size={18} />
            </span>
            <div>
              <div className="font-display text-xl text-bone-50">Recovery day</div>
              <div className="text-sm text-bone-200/70">Walk · sleep · stretch · stay hydrated.</div>
            </div>
          </div>
        </div>
      )}

      {/* TODAY'S TARGETS */}
      <SectionTitle
        eyebrow="Today’s numbers"
        title="Hit your targets"
        kicker={`${calorieTarget} kcal · ${user.targets.proteinG} g protein · ${user.targets.stepsK}k steps`}
      />

      <div className="grid grid-cols-2 gap-3">
        <StatTile
          icon={Apple}
          label="Protein"
          value={today.proteinG || 0}
          suffix={`/ ${user.targets.proteinG} g`}
          sub={`${proteinPct}% of target`}
        />
        <StatTile
          icon={Footprints}
          label="Steps"
          value={today.steps || 0}
          suffix={`/ ${user.targets.stepsK * 1000}`}
          sub={`${stepsPct}% of target`}
        />
        <StatTile
          icon={Droplet}
          label="Water"
          value={today.waterL || 0}
          suffix={`/ ${user.targets.waterL} L`}
          sub={`${waterPct}% of target`}
        />
        <StatTile
          icon={Moon}
          label="Sleep last night"
          value={today.sleepH || 0}
          suffix={`/ ${user.targets.sleepH} h`}
          sub="Sleep is training too"
        />
        <StatTile
          icon={Cigarette}
          label="Cigarettes today"
          value={today.cigarettes || 0}
          suffix={user.targets.cigarettes === 0 ? '/ 0 goal' : ''}
          sub={
            Number(today.cigarettes || 0) === 0
              ? 'Clean day. Stack them.'
              : 'Tomorrow’s the next chance.'
          }
        />
        <StatTile
          icon={Target}
          label="Weight"
          value={today.weightKg || user.weightKg}
          suffix="kg"
          sub={`Target ${user.targetWeightKg} kg`}
        />
      </div>

      {/* MEALS PREVIEW */}
      <SectionTitle
        eyebrow="Today’s meals"
        title="Eat to support the work"
        kicker="Open the diet section for full options and PG-friendly variants."
      />
      <div className="space-y-2">
        {dailyMealStructure.slice(0, 4).map((m) => (
          <button
            key={m.id}
            onClick={() => setActiveScreen('diet')}
            className="surface card-hover w-full p-4 rounded-2xl text-left flex items-center gap-3"
          >
            <span className="h-10 w-10 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center font-display text-sm">
              {m.label[0]}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-semibold text-bone-50">{m.label}</div>
                <div className="text-[10px] uppercase tracking-widest text-bone-200/55 shrink-0">
                  {m.time}
                </div>
              </div>
              <div className="text-xs text-bone-200/65 truncate">{m.options[0]}</div>
            </div>
            <span className="chip bg-white/5 text-bone-200/80">{m.proteinG} g</span>
          </button>
        ))}
        <button
          onClick={() => setActiveScreen('diet')}
          className="ghost-btn w-full"
        >
          See full diet plan
          <ArrowRight size={14} />
        </button>
      </div>

      {/* INSIGHT */}
      <SectionTitle
        eyebrow="Coach note"
        title="Belly fat is built in the kitchen"
        kicker="Spot reduction is a myth. Drop overall body fat, and the belly follows."
      />
      <div className="surface rounded-2xl p-5 flex items-start gap-3">
        <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
          <Sparkle size={16} />
        </span>
        <div className="text-sm text-bone-100/85 leading-relaxed">
          You can’t pick which fat goes first — that’s up to your genes. What you control is the
          environment: a small calorie deficit, 140 g protein, 8k steps, a heavy compound lift, and
          7 hours of sleep. Stack those daily and the mirror moves before the scale does.
        </div>
      </div>
    </div>
  )
}

export default Home
