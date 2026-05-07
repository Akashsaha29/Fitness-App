import React, { useState } from 'react'
import { workoutPlan, weeklySchedule } from '../data/workoutPlan.js'
import VideoCard from '../components/VideoCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import {
  Dumbbell,
  Bolt,
  Shield,
  ChevronDown,
  Calendar,
  Target
} from '../components/Icons.jsx'
import { buildExerciseQuery } from '../services/youtube.js'
import { safetyTips } from '../data/content.js'
import { useApp } from '../context/AppContext.jsx'

const ExerciseCard = ({ ex, idx }) => {
  const [open, setOpen] = useState(idx === 0)
  return (
    <div
      className={`surface rounded-2xl overflow-hidden border ${
        open ? 'border-ember-500/30' : 'border-white/5'
      }`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full px-4 py-3.5 flex items-center gap-3 text-left active:scale-[0.99] transition"
      >
        <div className="h-9 w-9 shrink-0 rounded-lg bg-ember-500/15 text-ember-300 flex items-center justify-center font-display text-base">
          {idx + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-bone-50 leading-tight">{ex.name}</div>
          <div className="text-[11px] text-bone-200/60 mt-0.5">
            {ex.sets} × {ex.reps} · rest {ex.rest}
          </div>
        </div>
        <ChevronDown
          size={18}
          className={`text-bone-200/55 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-4 animate-fade-up">
          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="surface-2 rounded-xl py-2 text-center">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Sets</div>
              <div className="font-display text-xl">{ex.sets}</div>
            </div>
            <div className="surface-2 rounded-xl py-2 text-center">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Reps</div>
              <div className="font-display text-xl">{ex.reps}</div>
            </div>
            <div className="surface-2 rounded-xl py-2 text-center">
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55">Rest</div>
              <div className="font-display text-xl">{ex.rest}</div>
            </div>
          </div>

          {/* Starting weight */}
          <div className="surface-2 rounded-xl p-3">
            <div className="label-eyebrow mb-1">Starting weight</div>
            <p className="text-sm text-bone-100/85">{ex.startWeight}</p>
          </div>

          {/* Progression */}
          <div className="surface-2 rounded-xl p-3">
            <div className="label-eyebrow mb-1">Progression rule</div>
            <p className="text-sm text-bone-100/85">{ex.progression}</p>
          </div>

          {/* Form cues */}
          <div className="surface-2 rounded-xl p-3">
            <div className="label-eyebrow mb-2">Form cues</div>
            <ul className="space-y-1.5">
              {ex.form.map((f, i) => (
                <li key={i} className="text-sm text-bone-100/85 flex gap-2">
                  <span className="text-ember-400 shrink-0">›</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Substitution */}
          {ex.sub && (
            <div className="surface-2 rounded-xl p-3">
              <div className="label-eyebrow mb-1">If equipment is taken</div>
              <p className="text-sm text-bone-100/85">{ex.sub}</p>
            </div>
          )}

          {/* Watch demo */}
          <VideoCard
            query={ex.videoQuery || buildExerciseQuery(ex.name)}
            kind="exercise"
            relevance={`Watch the exact form for ${ex.name} before you start.`}
          />
        </div>
      )}
    </div>
  )
}

const Workout = () => {
  const { user } = useApp()
  const [activeDay, setActiveDay] = useState(workoutPlan[0].id)
  const day = workoutPlan.find((d) => d.id === activeDay)

  return (
    <div className="container-fg pt-3 pb-24 stagger">
      <SectionTitle
        eyebrow="Train"
        title="5-day split, built for you"
        kicker={`Designed around ${user.trainingDaysPerWeek} days, ~${user.sessionMinutes} min sessions, full gym, training alone.`}
      />

      {/* Weekly schedule strip */}
      <div className="surface rounded-2xl p-3 mb-5">
        <div className="flex items-center gap-2 mb-2">
          <Calendar size={14} className="text-ember-400" />
          <div className="text-[11px] uppercase tracking-widest text-bone-200/65">
            Weekly schedule
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Object.entries(weeklySchedule).map(([dow, id]) => {
            const w = workoutPlan.find((d) => d.id === id)
            return (
              <div
                key={dow}
                className={`rounded-lg py-2 px-1 text-center text-[10px] font-semibold uppercase tracking-wider
                  ${
                    id === 'rest'
                      ? 'bg-white/5 text-bone-200/45'
                      : 'bg-ember-500/10 text-ember-300 border border-ember-500/20'
                  }`}
              >
                <div className="text-bone-200/70">{dow}</div>
                <div className="mt-0.5 text-[9px] truncate">{w ? w.name.split(' ')[0] : 'Rest'}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-2 -mx-1 px-1 snap-x snap-x-pad">
        {workoutPlan.map((d) => {
          const active = activeDay === d.id
          return (
            <button
              key={d.id}
              onClick={() => setActiveDay(d.id)}
              className={`shrink-0 snap-start rounded-xl px-3.5 py-2.5 border transition active:scale-95
                ${
                  active
                    ? 'bg-ember-500 text-white border-ember-500 shadow-ember-glow'
                    : 'bg-white/5 text-bone-200 border-white/10'
                }`}
            >
              <div
                className={`text-[10px] uppercase tracking-widest ${
                  active ? 'text-white/80' : 'text-bone-200/60'
                }`}
              >
                Day {workoutPlan.findIndex((x) => x.id === d.id) + 1}
              </div>
              <div className="font-display text-base leading-tight">{d.name}</div>
            </button>
          )
        })}
      </div>

      {/* Day overview */}
      <div
        className={`mt-4 surface rounded-2xl p-5 relative overflow-hidden bg-gradient-to-br ${day.color}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="chip bg-ember-500/15 text-ember-300 mb-2">
              <Dumbbell size={12} /> {day.duration} min · {day.exercises.length} lifts
            </div>
            <h3 className="display-h text-2xl text-bone-50 leading-tight">{day.name}</h3>
            <p className="text-sm text-bone-200/70 mt-1">{day.subtitle}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-bone-100/80">{day.notes}</p>
      </div>

      {/* Warm-up */}
      <SectionTitle eyebrow="Step 1" title="Warm-up · 5 minutes" />
      <div className="surface rounded-2xl p-4 space-y-2">
        {day.warmup.map((w, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="h-6 w-6 shrink-0 rounded-md bg-white/5 text-bone-200/70 text-xs flex items-center justify-center font-semibold">
              {i + 1}
            </span>
            <p className="text-sm text-bone-100/90">{w}</p>
          </div>
        ))}
      </div>

      {/* Working sets */}
      <SectionTitle
        eyebrow="Step 2"
        title="Working sets"
        kicker="Tap any exercise to see form, progression, video, and substitutions."
      />
      <div className="space-y-2.5">
        {day.exercises.map((ex, i) => (
          <ExerciseCard key={ex.name} ex={ex} idx={i} />
        ))}
      </div>

      {/* Solo gym safety */}
      <SectionTitle
        eyebrow="Step 3"
        title="Train safely alone"
        kicker="Six rules that turn a solo gym into a safe gym."
      />
      <div className="grid sm:grid-cols-2 gap-3">
        {safetyTips.map((s, i) => (
          <div key={i} className="surface card-hover rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
                <Shield size={16} />
              </span>
              <div>
                <div className="font-semibold text-bone-50">{s.title}</div>
                <p className="text-sm text-bone-200/70 mt-1">{s.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weight selection */}
      <SectionTitle
        eyebrow="Step 4"
        title="Pick weights without guessing"
        kicker="A simple framework that works on every lift, every time."
      />
      <div className="surface rounded-2xl p-5 space-y-4">
        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Target size={16} />
          </span>
          <div>
            <div className="font-semibold text-bone-50">The 2-rep buffer</div>
            <p className="text-sm text-bone-200/75 mt-1">
              Pick a weight where you stop two reps short of failure on your top set. If you hit
              the top of the rep range with that buffer for two sessions in a row, add the smallest
              load increment available.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Bolt size={16} />
          </span>
          <div>
            <div className="font-semibold text-bone-50">Double progression</div>
            <p className="text-sm text-bone-200/75 mt-1">
              Reps before weight. If the prescribed range is 8–10, hit 10 clean reps for all sets,
              then add 2.5 kg and start back at 8. This is the simplest, most effective way to grow
              without overcomplicating.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Shield size={16} />
          </span>
          <div>
            <div className="font-semibold text-bone-50">No-judgment first week</div>
            <p className="text-sm text-bone-200/75 mt-1">
              Restart loads conservatively. Going lighter than your old PRs in week 1 is a feature,
              not weakness. You will pass them inside a month.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Workout
