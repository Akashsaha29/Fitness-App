import React, { useState } from 'react'
import {
  dailyMealStructure,
  weeklyDietFramework,
  foodCards,
  kettleRecipes,
  supplementSchedule,
  stockUpList
} from '../data/dietPlan.js'
import VideoCard from '../components/VideoCard.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { ChevronDown, Apple, Cup, Bolt } from '../components/Icons.jsx'

const MealCard = ({ m }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className={`surface rounded-2xl ${open ? 'border-ember-500/30' : ''}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full p-4 text-left active:scale-[0.99] transition flex items-start gap-3"
      >
        <span className="h-10 w-10 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center font-display">
          {m.label[0]}
        </span>
        <div className="flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <div className="font-semibold text-bone-50">{m.label}</div>
            <div className="text-[10px] uppercase tracking-widest text-bone-200/55 shrink-0">
              {m.time}
            </div>
          </div>
          <div className="text-xs text-bone-200/70 mt-0.5">{m.purpose}</div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="chip bg-ember-500/10 text-ember-300">{m.proteinG} g protein</span>
            <span className="chip bg-white/5 text-bone-200/75">{m.cost}</span>
          </div>
        </div>
        <ChevronDown
          size={18}
          className={`text-bone-200/55 transition-transform ${open ? 'rotate-180' : ''} mt-1`}
        />
      </button>

      {open && (
        <div className="px-4 pb-4 pt-1 animate-fade-up">
          <div className="text-[11px] uppercase tracking-widest text-bone-200/55 mb-2">
            Pick one
          </div>
          <ul className="space-y-1.5">
            {m.options.map((o, i) => (
              <li key={i} className="surface-2 rounded-xl px-3 py-2.5 text-sm text-bone-100/90">
                <span className="text-ember-400 mr-2">›</span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

const RecipeCard = ({ r }) => {
  const [open, setOpen] = useState(false)
  return (
    <div className={`surface rounded-2xl ${open ? 'border-ember-500/30' : ''}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full p-4 text-left flex items-start gap-3"
      >
        <span className="h-10 w-10 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
          <Cup size={18} />
        </span>
        <div className="flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <div className="font-semibold text-bone-50">{r.name}</div>
            <span className="chip bg-ember-500/10 text-ember-300 shrink-0">{r.proteinG} g</span>
          </div>
          <div className="text-xs text-bone-200/70 mt-0.5">Best for: {r.bestFor}</div>
        </div>
        <ChevronDown
          size={18}
          className={`text-bone-200/55 transition-transform ${open ? 'rotate-180' : ''} mt-1`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3 animate-fade-up">
          <div>
            <div className="label-eyebrow mb-1.5">Ingredients</div>
            <ul className="space-y-1">
              {r.ingredients.map((ing, i) => (
                <li key={i} className="text-sm text-bone-100/90 flex gap-2">
                  <span className="text-ember-400">›</span>
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-eyebrow mb-1.5">Steps</div>
            <ol className="space-y-1.5">
              {r.steps.map((s, i) => (
                <li key={i} className="text-sm text-bone-100/90 flex gap-2">
                  <span className="h-5 w-5 shrink-0 rounded bg-white/5 text-bone-200/80 text-[11px] flex items-center justify-center font-semibold">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <VideoCard
            query={r.videoQuery}
            kind="cooking"
            cooking
            relevance="Quick electric-kettle walkthrough — perfect for PG / hostel."
          />
        </div>
      )}
    </div>
  )
}

const Diet = () => (
  <div className="container-fg pt-3 pb-24 stagger">
    <SectionTitle
      eyebrow="Diet"
      title="PG-friendly Indian plan"
      kicker="High-protein, low-cost, no fancy ingredients. Built for mess + kettle reality."
    />

    {/* Weekly framework */}
    <SectionTitle eyebrow="Week at a glance" title="7-day blueprint" />
    <div className="space-y-2">
      {weeklyDietFramework.map((d) => (
        <div key={d.day} className="surface rounded-2xl p-3.5 flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-ember-500/10 text-ember-300 flex flex-col items-center justify-center font-display leading-tight">
            <span className="text-[9px] uppercase tracking-widest">{d.day.slice(0, 3)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm text-bone-100/90 truncate">{d.blueprint}</div>
            <div className="flex gap-2 mt-1">
              <span className="chip bg-ember-500/10 text-ember-300">{d.proteinG} g protein</span>
              <span className="chip bg-white/5 text-bone-200/75">{d.cost}</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Daily meals */}
    <SectionTitle
      eyebrow="Daily structure"
      title="What to eat, when"
      kicker="Tap any meal to see PG-friendly options. Pick one, repeat what works."
    />
    <div className="space-y-2.5">
      {dailyMealStructure.map((m) => (
        <MealCard key={m.id} m={m} />
      ))}
    </div>

    {/* Visual food gallery */}
    <SectionTitle
      eyebrow="Your shopping basket"
      title="Cheap. Indian. High protein."
      kicker="Stock these and you cover 90% of the plan."
    />
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {foodCards.map((f) => (
        <div key={f.name} className="surface card-hover rounded-2xl overflow-hidden">
          <div className="relative aspect-[4/3] bg-ink-800">
            <img
              src={f.img}
              alt={f.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
            <span className="absolute top-2 left-2 chip bg-ember-500 text-white">{f.tag}</span>
            <div className="absolute bottom-2 left-3 right-3">
              <div className="font-display text-lg text-bone-50 leading-tight">{f.name}</div>
              <div className="text-[10px] text-bone-200/80">{f.budget}</div>
            </div>
          </div>
          <div className="p-3 space-y-1.5">
            <div className="text-[11px] text-ember-300 font-semibold">{f.benefit}</div>
            <div className="text-[11px] text-bone-200/65">When: {f.when}</div>
            <div className="text-[11px] text-bone-100/85">{f.why}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Stock-up list */}
    <SectionTitle
      eyebrow="Monthly stock-up"
      title="One trip, one week sorted"
      kicker="Approximate Indian retail prices — adjust by city."
    />
    <div className="surface rounded-2xl divide-y divide-white/5">
      {stockUpList.map((s, i) => (
        <div key={i} className="px-4 py-3 flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            <div className="font-semibold text-bone-50 text-sm">{s.item}</div>
            <div className="text-[11px] text-bone-200/65 truncate">{s.why}</div>
          </div>
          <div className="text-xs font-mono text-ember-300 shrink-0">{s.cost}</div>
        </div>
      ))}
    </div>

    {/* Supplements */}
    <SectionTitle
      eyebrow="Supplements"
      title="What to take, when"
      kicker="None of these replace food, sleep, or showing up. They support all three."
    />
    <div className="space-y-2.5">
      {supplementSchedule.map((s) => (
        <div key={s.name} className="surface rounded-2xl p-4 flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-ember-500/15 text-ember-400 flex items-center justify-center">
            <Bolt size={16} />
          </span>
          <div className="flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <div className="font-semibold text-bone-50">{s.name}</div>
              <div className="text-[10px] uppercase tracking-widest text-bone-200/55 shrink-0">
                {s.dose}
              </div>
            </div>
            <div className="text-xs text-bone-200/70 mt-0.5">When: {s.when}</div>
            <div className="text-sm text-bone-100/85 mt-1.5">{s.note}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Kettle recipes */}
    <SectionTitle
      eyebrow="Multi-kettle recipes"
      title="Cook real food in your room"
      kicker="No mess kitchen needed. Each recipe links to a kettle-specific cooking demo."
    />
    <div className="space-y-2.5">
      {kettleRecipes.map((r) => (
        <RecipeCard key={r.id} r={r} />
      ))}
    </div>
  </div>
)

export default Diet
