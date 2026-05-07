# FORGE — 8 Week Transformation

A premium, mobile-first fitness coaching web app for Indian users who want to lose belly fat,
build muscle, and get stronger — even while living on a PG / hostel and training alone.

Built with **React 18 + Vite + Tailwind CSS**. Every section is interactive, every data point is
tracked, and every exercise has a YouTube demo card that fetches dynamically from the YouTube
Data API v3 (with a curated mock fallback so the app works even without an API key).

---

## ✨ What’s inside

- **Today dashboard** — daily score ring, streak, weight delta, today’s workout, today’s meals
- **5-day workout split** — Push / Pull / Legs+Core / Upper / Full Body, every exercise with sets,
  reps, rest, starting load, progression rule, form cues, substitutions, and a Watch Demo card
- **PG-friendly diet plan** — weekly framework, daily meal structure, low-cost Indian food gallery,
  monthly stock-up list with prices
- **Multi-kettle recipes** — boiled eggs, masala oats, paneer bowl, soy chunks, scrambled eggs,
  curd-oats — each with a kettle-specific cooking demo card
- **Daily tracker** — weight, waist, workout, steps, water, protein, sleep, cigarettes, notes
- **14-day trends** — bar charts for steps, protein, weight
- **8-week roadmap** — what to expect each week, what win to chase
- **Solo gym safety**, **weight selection**, **belly fat truth**, **FAQ**, **editable profile**
- **localStorage persistence** — everything survives reloads, no backend needed
- **PWA-ready architecture** — turn it into an installable app in 5 minutes (see notes below)

---

## 🏃 Run it locally

Requires **Node.js 18+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Add a YouTube API key for live videos
cp .env.example .env
# then edit .env and paste your key into VITE_YOUTUBE_API_KEY

# 3. Start the dev server
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`). On your phone, open the
same URL on your local network — the app is designed mobile-first.

```bash
# Production build
npm run build

# Preview the production build locally
npm run preview
```

---

## 🔑 YouTube API integration

Workout and cooking demo videos are fetched dynamically via the **YouTube Data API v3**.

### Get a key

1. Go to [Google Cloud Console](https://console.cloud.google.com).
2. Create a new project (or pick an existing one).
3. **APIs & Services → Library → YouTube Data API v3 → Enable**.
4. **APIs & Services → Credentials → Create credentials → API key**.
5. (Recommended) Restrict the key:
   - Application restrictions: **HTTP referrers**, then add your dev URL (e.g. `http://localhost:5173/*`)
     and your production URL (e.g. `https://your-site.vercel.app/*`).
   - API restrictions: **YouTube Data API v3** only.
6. Paste the key into `.env`:

```env
VITE_YOUTUBE_API_KEY=AIzaSy...your_key_here
```

7. Restart the dev server.

### How the integration works

- Each exercise carries a `videoQuery` like `"incline dumbbell press proper form"`.
- Each kettle recipe carries a `videoQuery` like `"electric kettle masala oats"`.
- `src/services/youtube.js` calls the API with `publishedAfter=2025-01-01` to bias toward
  recent uploads, and caches each result in `localStorage` for 7 days to save quota.
- If the key is missing or the API call fails, `src/services/mockVideos.js` returns a
  curated fallback card with a generated SVG thumbnail and a YouTube search URL — so the UI
  never breaks.

### Quota note

The free tier gives ~10,000 units/day. Each search costs 100 units. The 7-day localStorage
cache means a typical user makes a handful of calls per day, well inside free limits.

---

## 📁 Project structure

```
forge-fitness/
├─ public/
│  └─ forge-icon.svg
├─ src/
│  ├─ components/
│  │  ├─ BottomNav.jsx
│  │  ├─ Header.jsx
│  │  ├─ Icons.jsx
│  │  ├─ ProgressRing.jsx
│  │  ├─ SectionTitle.jsx
│  │  ├─ StatTile.jsx
│  │  └─ VideoCard.jsx
│  ├─ context/
│  │  └─ AppContext.jsx
│  ├─ data/
│  │  ├─ content.js          // roadmap, FAQ, safety tips, principles
│  │  ├─ dietPlan.js         // meals, foods, recipes, supplements
│  │  ├─ userProfile.js      // default user prefilled per the brief
│  │  └─ workoutPlan.js      // 5-day split with full programming
│  ├─ hooks/
│  │  └─ useLocalStorage.js
│  ├─ pages/
│  │  ├─ Diet.jsx
│  │  ├─ Home.jsx            // Today dashboard
│  │  ├─ Profile.jsx         // settings + roadmap + FAQ + footer
│  │  ├─ Track.jsx           // daily tracking + 14-day trends
│  │  └─ Workout.jsx         // 5-day split + day cards + form videos
│  ├─ services/
│  │  ├─ mockVideos.js       // fallback video data
│  │  └─ youtube.js          // YouTube Data API v3 client + cache
│  ├─ styles/
│  │  └─ index.css
│  ├─ utils/
│  │  └─ tracking.js         // scoring, streaks, BMI, deltas
│  ├─ App.jsx
│  └─ main.jsx
├─ .env.example
├─ .gitignore
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
└─ vite.config.js
```

---

## 🚀 Push to GitHub

```bash
# from inside forge-fitness/
git init
git add .
git commit -m "FORGE — initial commit"

# create an empty repo on github.com (don't add a README on the GitHub side)
git branch -M main
git remote add origin https://github.com/<your-username>/forge-fitness.git
git push -u origin main
```

> ⚠️ Never commit `.env`. The `.gitignore` already excludes it. If you accidentally commit a key,
> rotate it immediately in Google Cloud Console.

---

## 🌍 Deploy

### Vercel (easiest)

1. Push to GitHub (above).
2. Go to [vercel.com](https://vercel.com) → **New project** → import the repo.
3. Vercel auto-detects Vite. Leave defaults.
4. Add environment variable: `VITE_YOUTUBE_API_KEY = your_key`.
5. Deploy. You get a `*.vercel.app` URL in ~30 seconds.

### Netlify

1. Push to GitHub.
2. [netlify.com](https://netlify.com) → **Add new site → Import from Git**.
3. Build command: `npm run build` · Publish directory: `dist`.
4. Add environment variable `VITE_YOUTUBE_API_KEY`.
5. Deploy.

### GitHub Pages

```bash
npm run build
# install gh-pages once
npm i -D gh-pages
# add to package.json scripts: "deploy": "gh-pages -d dist"
npm run deploy
```

> For GitHub Pages, you may need to set `base: '/forge-fitness/'` in `vite.config.js` to match
> your repo name.

### Cloudflare Pages

1. Push to GitHub.
2. Cloudflare → Pages → Connect to Git → Build command `npm run build` · Output `dist`.
3. Add `VITE_YOUTUBE_API_KEY` in environment variables.

---

## 📲 Add to phone home screen (PWA-lite)

Even without a service worker, modern browsers let you install this site as an app:

- **Android Chrome**: tap the menu → **Add to Home screen**.
- **iOS Safari**: share button → **Add to Home Screen**.

The app already has the right `theme-color`, viewport, and touch sizing for this.

To make it a full PWA later, add `vite-plugin-pwa` and a `manifest.webmanifest`. The codebase is
already structured for that — no refactoring needed.

---

## 🧠 How to actually use this app

1. **Day 1**: open `Profile`, glance through the roadmap, confirm your daily targets.
2. **Every morning**: open `Today`, see your workout, see your meals, log breakfast steps + water.
3. **Before the gym**: open `Train`, select today’s day, scroll through the lifts. Watch the form
   demo on any lift you’re unsure about.
4. **After the gym**: tap **Mark workout complete** on the Track page. Log your weight if it’s a
   weigh-in morning.
5. **Every evening**: log protein, steps, water, cigarettes, sleep target. Add a one-line note.
6. **Every Sunday**: open Profile → scroll the roadmap → check off this week’s win.

---

## 🛠 Tech notes

- **No external state library** — `useLocalStorage` + a single `AppContext` is enough.
- **No icon library** — every icon is an inline SVG in `Icons.jsx`. Zero KB shipped that you don't use.
- **No router** — five tabs are switched via context. Keeps the bundle tiny and the back button
  predictable on mobile.
- **All data is hand-curated** — workout programming, diet rules, recipes, prices. Editable in
  `src/data/`. Swap a tofu bowl in 10 seconds.

---

## 📝 License

MIT — use it, fork it, ship it.
