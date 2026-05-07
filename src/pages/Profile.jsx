import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { roadmap, faqs, consistencyPrinciples } from '../data/content.js'
import { computeBMI, computeWeightDelta } from '../utils/tracking.js'
import {
  User,
  Target,
  ChevronDown,
  Mail,
  Sparkle,
  Flame,
  Bolt
} from '../components/Icons.jsx'

const Field = ({ label, value, onChange, suffix, type = 'text', min, max, step }) => (
  <label className="block">
    <div className="text-[10px] uppercase tracking-widest text-bone-200/55 mb-1.5">{label}</div>
    <div className="surface-2 rounded-xl flex items-center px-3 py-2.5">
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        min={min}
        max={max}
        step={step}
        inputMode={type === 'number' ? 'decimal' : 'text'}
        className="bg-transparent w-full text-bone-50 focus:outline-none"
      />
      {suffix && <span className="text-bone-200/55 text-xs shrink-0">{suffix}</span>}
    </div>
  </label>
)

const FAQItem = ({ q, a, idx }) => {
  const [open, setOpen] = useState(idx === 0)
  return (
    <div className={`surface rounded-2xl ${open ? 'border-ember-500/30' : ''}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full p-4 flex items-start gap-3 text-left"
      >
        <span className="h-7 w-7 shrink-0 rounded-lg bg-ember-500/15 text-ember-300 text-xs font-display flex items-center justify-center">
          {idx + 1}
        </span>
        <div className="flex-1 font-semibold text-bone-50 leading-snug">{q}</div>
        <ChevronDown
          size={18}
          className={`text-bone-200/55 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 pl-14 text-sm text-bone-100/85 animate-fade-up">{a}</div>
      )}
    </div>
  )
}

const Profile = () => {
  const { user, setUser, entries, resetTracking } = useApp()
  const [showReset, setShowReset] = useState(false)

  const bmi = computeBMI(Number(user.weightKg), Number(user.heightCm))
  const delta = computeWeightDelta(entries)

  const set = (field) => (val) => setUser((u) => ({ ...u, [field]: val }))
  const setTarget = (field) => (val) =>
    setUser((u) => ({ ...u, targets: { ...u.targets, [field]: Number(val) } }))

  return (
    <div className="container-fg pt-3 pb-24 stagger">
      {/* Hero */}
      <div className="surface rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ember-500/15 blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3">
          <span className="h-12 w-12 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <User size={22} />
          </span>
          <div>
            <div className="font-display text-2xl text-bone-50 leading-tight">{user.name}</div>
            <div className="text-xs text-bone-200/65">
              {user.age} · {user.gender} · {user.heightFt} ft · {user.weightKg} kg
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="surface-2 rounded-xl py-2 px-2 text-center">
            <div className="text-[9px] uppercase tracking-widest text-bone-200/55">BMI</div>
            <div className="font-display text-xl">{bmi ?? '—'}</div>
          </div>
          <div className="surface-2 rounded-xl py-2 px-2 text-center">
            <div className="text-[9px] uppercase tracking-widest text-bone-200/55">To go</div>
            <div className="font-display text-xl">
              {Math.max(0, (Number(user.weightKg) - user.targetWeightKg)).toFixed(1)} kg
            </div>
          </div>
          <div className="surface-2 rounded-xl py-2 px-2 text-center">
            <div className="text-[9px] uppercase tracking-widest text-bone-200/55">Δ so far</div>
            <div className="font-display text-xl">
              {delta === null ? '—' : `${delta > 0 ? '+' : ''}${delta}`}
            </div>
          </div>
        </div>
      </div>

      {/* Goal */}
      <SectionTitle eyebrow="Your goal" title="Where we’re going" />
      <div className="surface rounded-2xl p-5 flex items-start gap-3">
        <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
          <Target size={16} />
        </span>
        <div>
          <div className="font-semibold text-bone-50">{user.goal}</div>
          <p className="text-sm text-bone-200/75 mt-1">
            Drop to <span className="text-ember-300 font-semibold">{user.targetWeightKg} kg</span> over{' '}
            <span className="text-ember-300 font-semibold">{user.weeksPlan} weeks</span>. Anchor focus:{' '}
            {user.primaryFocus.join(', ').toLowerCase()}.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {user.supplements.map((s) => (
              <span key={s} className="chip bg-white/5 text-bone-200/80">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Roadmap */}
      <SectionTitle
        eyebrow="8-week roadmap"
        title="What each week delivers"
        kicker="The plan is patient. You should be too."
      />
      <div className="space-y-2">
        {roadmap.map((r) => (
          <div key={r.week} className="surface rounded-2xl p-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl text-ember-400 leading-none">
                  W{r.week}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-bone-200/55">
                  {r.phase}
                </span>
              </div>
              <span className="chip bg-ember-500/10 text-ember-300">{r.focus}</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mt-3">
              <div className="surface-2 rounded-xl p-3">
                <div className="label-eyebrow mb-1">Expect</div>
                <p className="text-sm text-bone-100/85">{r.expect}</p>
              </div>
              <div className="surface-2 rounded-xl p-3">
                <div className="label-eyebrow mb-1">This week’s win</div>
                <p className="text-sm text-bone-100/85">{r.win}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Belly fat truth */}
      <SectionTitle
        eyebrow="Belly fat — the truth"
        title="Why crunches won’t do it"
      />
      <div className="surface rounded-2xl p-5 space-y-4">
        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Sparkle size={16} />
          </span>
          <div>
            <div className="font-semibold text-bone-50">Spot reduction is a myth.</div>
            <p className="text-sm text-bone-200/75 mt-1">
              You can’t target where fat leaves the body. What you control is total body fat — that
              comes from a small calorie deficit, daily steps, and high protein. Belly fat is
              usually the last to go, but it does go.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Flame size={16} />
          </span>
          <div>
            <div className="font-semibold text-bone-50">You can do both.</div>
            <p className="text-sm text-bone-200/75 mt-1">
              Returning trainees with body fat to lose are the perfect candidates for body
              recomposition: lose fat and build muscle at the same time. Lift heavy. Hit your
              protein. Don’t crash diet.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Bolt size={16} />
          </span>
          <div>
            <div className="font-semibold text-bone-50">8 weeks is enough — for visible change.</div>
            <p className="text-sm text-bone-200/75 mt-1">
              Not for a six-pack. For a 3–5 kg drop, a noticeably tighter waist, real upper-body
              definition, and lifts you couldn’t do at the start. Then you reset for the next 8.
            </p>
          </div>
        </div>
      </div>

      {/* Motivation principles */}
      <SectionTitle
        eyebrow="Consistency"
        title="The only six things that matter"
      />
      <div className="grid sm:grid-cols-2 gap-2.5">
        {consistencyPrinciples.map((p, i) => (
          <div key={i} className="surface rounded-2xl p-4 flex items-start gap-3">
            <span className="h-7 w-7 shrink-0 rounded-lg bg-ember-500/15 text-ember-300 text-xs font-display flex items-center justify-center">
              {i + 1}
            </span>
            <p className="text-sm text-bone-100/90">{p}</p>
          </div>
        ))}
      </div>

      {/* Editable Profile */}
      <SectionTitle eyebrow="Settings" title="Edit your profile" kicker="Saved automatically." />
      <div className="surface rounded-2xl p-4 grid grid-cols-2 gap-3">
        <Field label="Name" value={user.name} onChange={set('name')} />
        <Field label="Age" value={user.age} onChange={set('age')} type="number" suffix="yrs" />
        <Field label="Height" value={user.heightCm} onChange={set('heightCm')} type="number" suffix="cm" />
        <Field label="Weight" value={user.weightKg} onChange={set('weightKg')} type="number" suffix="kg" />
        <Field
          label="Target weight"
          value={user.targetWeightKg}
          onChange={set('targetWeightKg')}
          type="number"
          suffix="kg"
        />
        <Field
          label="Sessions / week"
          value={user.trainingDaysPerWeek}
          onChange={set('trainingDaysPerWeek')}
          type="number"
          suffix="days"
        />
      </div>

      <SectionTitle eyebrow="Daily targets" title="Tune your targets" />
      <div className="surface rounded-2xl p-4 grid grid-cols-2 gap-3">
        <Field
          label="Protein"
          value={user.targets.proteinG}
          onChange={setTarget('proteinG')}
          type="number"
          suffix="g"
        />
        <Field
          label="Water"
          value={user.targets.waterL}
          onChange={setTarget('waterL')}
          type="number"
          step="0.1"
          suffix="L"
        />
        <Field
          label="Steps"
          value={user.targets.stepsK}
          onChange={setTarget('stepsK')}
          type="number"
          suffix="k"
        />
        <Field
          label="Sleep"
          value={user.targets.sleepH}
          onChange={setTarget('sleepH')}
          type="number"
          suffix="h"
        />
        <Field
          label="Cigarette goal"
          value={user.targets.cigarettes}
          onChange={setTarget('cigarettes')}
          type="number"
          suffix="/ day"
        />
      </div>

      {/* Reset */}
      <div className="mt-5">
        {!showReset ? (
          <button
            onClick={() => setShowReset(true)}
            className="ghost-btn w-full text-bone-200/75"
          >
            Reset all tracking data
          </button>
        ) : (
          <div className="surface rounded-2xl p-4 border-ember-500/30">
            <div className="text-sm text-bone-100/90 mb-3">
              Erases every logged day. Profile and targets stay. This can’t be undone.
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setShowReset(false)} className="ghost-btn">
                Cancel
              </button>
              <button
                onClick={() => {
                  resetTracking()
                  setShowReset(false)
                }}
                className="ember-btn"
              >
                Yes, reset
              </button>
            </div>
          </div>
        )}
      </div>

      {/* FAQ */}
      <SectionTitle eyebrow="FAQ" title="Real questions, real answers" />
      <div className="space-y-2.5">
        {faqs.map((f, i) => (
          <FAQItem key={i} q={f.q} a={f.a} idx={i} />
        ))}
      </div>

      {/* CTA */}
      <SectionTitle eyebrow="Need a coach in your pocket?" title="Run this for 8 weeks" />
      <div className="surface rounded-2xl p-5 text-center bg-gradient-to-br from-ember-500/10 to-ember-700/0">
        <div className="text-bone-100/90 text-sm">
          Bookmark this app on your phone. Open it before every workout. Log every day. Re-read
          this card when you feel like quitting.
        </div>
        <a
          href="mailto:?subject=My FORGE 8 week transformation"
          className="ember-btn mt-4 inline-flex"
        >
          <Mail size={16} />
          Share with my coach
        </a>
      </div>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-white/5 text-center text-[11px] text-bone-200/45">
        FORGE · Built mobile-first · Tracking saved on this device · {new Date().getFullYear()}
      </div>
    </div>
  )
}

export default Profile
