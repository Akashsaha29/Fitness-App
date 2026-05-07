// Curated fallback video metadata for every exercise + recipe video query.
// Used when VITE_YOUTUBE_API_KEY is not set, or when the API call fails.
// Thumbnails are placeholder gradient SVGs generated locally so we never need
// to ship copyrighted YouTube thumbnails when running offline.

const placeholderThumb = (label, hue) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 270'>
      <defs>
        <linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
          <stop offset='0%' stop-color='hsl(${hue},85%,18%)'/>
          <stop offset='100%' stop-color='hsl(${hue},75%,8%)'/>
        </linearGradient>
        <pattern id='p' width='8' height='8' patternUnits='userSpaceOnUse'>
          <circle cx='2' cy='2' r='0.6' fill='rgba(255,255,255,0.07)'/>
        </pattern>
      </defs>
      <rect width='480' height='270' fill='url(#g)'/>
      <rect width='480' height='270' fill='url(#p)'/>
      <g font-family='Bebas Neue, Inter, sans-serif' fill='white'>
        <text x='28' y='150' font-size='34' letter-spacing='1.5' opacity='0.95'>${label}</text>
        <text x='28' y='184' font-size='14' opacity='0.6'>Demo · proper form</text>
      </g>
      <circle cx='420' cy='220' r='26' fill='rgba(242,92,5,0.95)'/>
      <polygon points='412,210 412,232 432,221' fill='white'/>
    </svg>`
  )}`

// Map common exercise / recipe queries → mock results.
const mockMap = {
  // PUSH
  'incline dumbbell press proper form': {
    title: 'Incline DB Press — Form Tutorial',
    channel: 'Athlean-X',
    thumb: placeholderThumb('INCLINE DB PRESS', 18),
    url: 'https://www.youtube.com/results?search_query=incline+dumbbell+press+proper+form'
  },
  'machine chest press form beginner': {
    title: 'Machine Chest Press for Beginners',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('MACHINE CHEST PRESS', 14),
    url: 'https://www.youtube.com/results?search_query=machine+chest+press+form+beginner'
  },
  'seated dumbbell shoulder press proper form': {
    title: 'Seated DB Shoulder Press — Proper Form',
    channel: 'Renaissance Periodization',
    thumb: placeholderThumb('SHOULDER PRESS', 20),
    url: 'https://www.youtube.com/results?search_query=seated+dumbbell+shoulder+press+form'
  },
  'cable lateral raise proper form': {
    title: 'Cable Lateral Raise (Don\'t Do This)',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('CABLE LATERALS', 28),
    url: 'https://www.youtube.com/results?search_query=cable+lateral+raise+proper+form'
  },
  'triceps rope pushdown form': {
    title: 'Triceps Pushdown — Common Mistakes',
    channel: 'Athlean-X',
    thumb: placeholderThumb('TRICEPS PUSHDOWN', 22),
    url: 'https://www.youtube.com/results?search_query=triceps+rope+pushdown+form'
  },
  'overhead dumbbell triceps extension form': {
    title: 'Overhead Triceps Extension — Long Head',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('OH TRICEPS EXT', 16),
    url: 'https://www.youtube.com/results?search_query=overhead+dumbbell+triceps+extension+form'
  },

  // PULL
  'lat pulldown proper form for beginners': {
    title: 'Lat Pulldown — Proper Form',
    channel: 'Jeremy Ethier',
    thumb: placeholderThumb('LAT PULLDOWN', 210),
    url: 'https://www.youtube.com/results?search_query=lat+pulldown+proper+form+beginners'
  },
  'chest supported dumbbell row form': {
    title: 'Chest-Supported DB Row',
    channel: 'Renaissance Periodization',
    thumb: placeholderThumb('CHEST-SUPPORTED ROW', 200),
    url: 'https://www.youtube.com/results?search_query=chest+supported+dumbbell+row+form'
  },
  'seated cable row close grip form': {
    title: 'Seated Cable Row — Close Grip',
    channel: 'Athlean-X',
    thumb: placeholderThumb('SEATED CABLE ROW', 220),
    url: 'https://www.youtube.com/results?search_query=seated+cable+row+close+grip+form'
  },
  'face pull proper form rear delts': {
    title: 'Face Pull — Rear Delt Builder',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('FACE PULL', 240),
    url: 'https://www.youtube.com/results?search_query=face+pull+proper+form'
  },
  'incline dumbbell curl form': {
    title: 'Incline DB Curl — Bigger Biceps',
    channel: 'Jeremy Ethier',
    thumb: placeholderThumb('INCLINE CURL', 36),
    url: 'https://www.youtube.com/results?search_query=incline+dumbbell+curl+form'
  },
  'hammer curl form for biceps': {
    title: 'Hammer Curl — Brachialis Focus',
    channel: 'Athlean-X',
    thumb: placeholderThumb('HAMMER CURL', 30),
    url: 'https://www.youtube.com/results?search_query=hammer+curl+form'
  },

  // LEGS
  'goblet squat form': {
    title: 'Goblet Squat — Beginner-Friendly',
    channel: 'Squat University',
    thumb: placeholderThumb('GOBLET SQUAT', 130),
    url: 'https://www.youtube.com/results?search_query=goblet+squat+form'
  },
  'leg press proper form beginner': {
    title: 'Leg Press — Proper Form',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('LEG PRESS', 140),
    url: 'https://www.youtube.com/results?search_query=leg+press+proper+form'
  },
  'romanian deadlift proper form': {
    title: 'Romanian Deadlift — Proper Form',
    channel: 'Squat University',
    thumb: placeholderThumb('ROMANIAN DEADLIFT', 160),
    url: 'https://www.youtube.com/results?search_query=romanian+deadlift+proper+form'
  },
  'walking lunges form': {
    title: 'Walking Lunges — Form Tutorial',
    channel: 'Athlean-X',
    thumb: placeholderThumb('WALKING LUNGES', 150),
    url: 'https://www.youtube.com/results?search_query=walking+lunges+form'
  },
  'seated leg curl proper form': {
    title: 'Seated Leg Curl — Hamstring Focus',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('LEG CURL', 170),
    url: 'https://www.youtube.com/results?search_query=seated+leg+curl+form'
  },
  'plank proper form abs': {
    title: 'Plank — Stop Doing It Wrong',
    channel: 'Athlean-X',
    thumb: placeholderThumb('PLANK', 320),
    url: 'https://www.youtube.com/results?search_query=plank+proper+form'
  },
  'hanging knee raise form': {
    title: 'Hanging Knee Raise — Lower Abs',
    channel: 'Jeremy Ethier',
    thumb: placeholderThumb('HANGING KNEE RAISE', 280),
    url: 'https://www.youtube.com/results?search_query=hanging+knee+raise+form'
  },

  // UPPER FOCUS
  'flat dumbbell press form': {
    title: 'Flat DB Press — Tutorial',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('FLAT DB PRESS', 12),
    url: 'https://www.youtube.com/results?search_query=flat+dumbbell+press+form'
  },
  'one arm dumbbell row form': {
    title: 'Single-Arm DB Row — Form Cues',
    channel: 'Athlean-X',
    thumb: placeholderThumb('ONE-ARM DB ROW', 230),
    url: 'https://www.youtube.com/results?search_query=one+arm+dumbbell+row+form'
  },
  'cable chest fly high to low form': {
    title: 'High-to-Low Cable Fly',
    channel: 'Jeremy Ethier',
    thumb: placeholderThumb('CABLE FLY', 8),
    url: 'https://www.youtube.com/results?search_query=cable+chest+fly+high+to+low+form'
  },
  'straight arm pulldown form': {
    title: 'Straight-Arm Pulldown — Lat Stretch',
    channel: 'Athlean-X',
    thumb: placeholderThumb('STRAIGHT-ARM PULLDOWN', 200),
    url: 'https://www.youtube.com/results?search_query=straight+arm+pulldown+form'
  },
  'ez bar curl proper form': {
    title: 'EZ-Bar Curl — Form Tutorial',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('EZ-BAR CURL', 40),
    url: 'https://www.youtube.com/results?search_query=ez+bar+curl+form'
  },
  'triceps dip machine form': {
    title: 'Triceps Dip Machine Form',
    channel: 'Renaissance Periodization',
    thumb: placeholderThumb('DIP MACHINE', 24),
    url: 'https://www.youtube.com/results?search_query=triceps+dip+machine+form'
  },

  // FULL BODY
  'conventional deadlift proper form for beginners': {
    title: 'Conventional Deadlift — Beginner Guide',
    channel: 'Squat University',
    thumb: placeholderThumb('DEADLIFT', 0),
    url: 'https://www.youtube.com/results?search_query=conventional+deadlift+proper+form'
  },
  'dumbbell bench press form': {
    title: 'Dumbbell Bench Press — Form',
    channel: 'Jeff Nippard',
    thumb: placeholderThumb('DB BENCH PRESS', 10),
    url: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form'
  },
  'lat pulldown form': {
    title: 'Lat Pulldown — Form Cues',
    channel: 'Jeremy Ethier',
    thumb: placeholderThumb('LAT PULLDOWN', 215),
    url: 'https://www.youtube.com/results?search_query=lat+pulldown+form'
  },
  'kettlebell swing proper form': {
    title: 'Kettlebell Swing — Hip Hinge',
    channel: 'StrongFirst',
    thumb: placeholderThumb('KB SWING', 340),
    url: 'https://www.youtube.com/results?search_query=kettlebell+swing+proper+form'
  },

  // KETTLE COOKING
  'electric kettle boiled eggs hostel': {
    title: 'Boiled Eggs in Electric Kettle',
    channel: 'Hostel Hacks India',
    thumb: placeholderThumb('KETTLE BOILED EGGS', 50),
    url: 'https://www.youtube.com/results?search_query=electric+kettle+boiled+eggs'
  },
  'electric kettle masala oats recipe': {
    title: 'Masala Oats in Electric Kettle',
    channel: 'PG Cooking Diaries',
    thumb: placeholderThumb('MASALA OATS', 60),
    url: 'https://www.youtube.com/results?search_query=electric+kettle+masala+oats'
  },
  'electric kettle paneer recipe hostel': {
    title: 'Paneer Bhurji in Electric Kettle',
    channel: 'Hostel Hacks India',
    thumb: placeholderThumb('KETTLE PANEER', 45),
    url: 'https://www.youtube.com/results?search_query=electric+kettle+paneer+recipe'
  },
  'electric kettle soya chunks recipe': {
    title: 'Soya Chunks in Electric Kettle',
    channel: 'PG Cooking Diaries',
    thumb: placeholderThumb('SOYA CHUNKS', 70),
    url: 'https://www.youtube.com/results?search_query=electric+kettle+soya+chunks+recipe'
  },
  'electric kettle scrambled eggs hostel': {
    title: 'Scrambled Eggs in Electric Kettle',
    channel: 'Hostel Hacks India',
    thumb: placeholderThumb('KETTLE SCRAMBLED', 55),
    url: 'https://www.youtube.com/results?search_query=electric+kettle+scrambled+eggs'
  },
  'overnight curd oats recipe healthy': {
    title: 'Curd-Oats Bowl — No Cook',
    channel: 'Healthy Indian Eats',
    thumb: placeholderThumb('CURD OATS', 80),
    url: 'https://www.youtube.com/results?search_query=curd+oats+bowl+recipe'
  }
}

// Generic fallback if a query is missing from the map.
const genericFallback = (query) => ({
  title: `${query} — Tutorial`,
  channel: 'YouTube · Top result',
  thumb: placeholderThumb(query.slice(0, 22).toUpperCase(), 18),
  url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
})

export const getMockVideo = (query) => {
  const key = query.toLowerCase().trim()
  return mockMap[key] || genericFallback(query)
}
