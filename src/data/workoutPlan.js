// 5-day split designed for a returning trainee with full gym access.
// Each exercise carries: name, sets, reps, rest, starting load guidance,
// progression rule, form cues, substitution, video query for YouTube.

export const workoutPlan = [
  /* ----------------------------- DAY 1 PUSH ---------------------------- */
  {
    id: 'day1',
    name: 'Push',
    subtitle: 'Chest · Shoulders · Triceps',
    focus: 'Chest + Shoulders + Triceps',
    duration: 65,
    color: 'from-ember-500/20 to-ember-700/0',
    warmup: [
      '5 min easy cycling or treadmill',
      'Arm circles 20 reps each direction',
      'Band pull-aparts 2x15',
      '1 light warm-up set on the first big lift'
    ],
    notes:
      'Keep ego in check on bench. Two reps left in the tank on most working sets — that is where growth lives.',
    exercises: [
      {
        name: 'Incline Dumbbell Bench Press',
        sets: 4, reps: '8–10', rest: '90 s',
        startWeight: 'Start 12.5–15 kg / dumbbell. Add 2.5 kg only when you hit 10 clean reps two sessions in a row.',
        progression: 'Double-progression: top of range, both sessions → +2.5 kg.',
        form: [
          'Bench at 30° (low incline) — high incline turns it into a shoulder press',
          'Elbows under wrists, slight flare not full chicken-wings',
          'Dumbbells touch upper chest, push slightly inward at top'
        ],
        sub: 'Incline barbell press if dumbbells unavailable.',
        videoQuery: 'incline dumbbell press proper form'
      },
      {
        name: 'Flat Machine Chest Press',
        sets: 3, reps: '10–12', rest: '75 s',
        startWeight: 'Pick a load you stop 2 reps short of failure on rep 12.',
        progression: 'Add one rep per session, then a plate.',
        form: [
          'Keep shoulder blades pinned to the pad',
          'Don’t bottom out the elbows — hard stretch, not joint pain'
        ],
        sub: 'Flat dumbbell press if no machine.',
        videoQuery: 'machine chest press form beginner'
      },
      {
        name: 'Seated Dumbbell Shoulder Press',
        sets: 3, reps: '8–10', rest: '90 s',
        startWeight: 'Start 8–10 kg. Stay strict — no bouncing.',
        progression: '+2.5 kg when 10 clean reps × 3 sets.',
        form: [
          'Bench at 80–85°, lower back pressed in',
          'Dumbbells stop at ear level on the way down — full range, but no shoulder strain'
        ],
        sub: 'Machine shoulder press.',
        videoQuery: 'seated dumbbell shoulder press proper form'
      },
      {
        name: 'Cable Lateral Raise (one arm)',
        sets: 3, reps: '12–15', rest: '60 s',
        startWeight: 'Light. 5–7.5 kg. Form > load.',
        progression: 'Add reps before weight. Lateral delts respond to tension, not heroics.',
        form: [
          'Slight forward lean, lead with the elbow',
          'Stop the moment you feel traps taking over'
        ],
        sub: 'Dumbbell lateral raise.',
        videoQuery: 'cable lateral raise proper form'
      },
      {
        name: 'Triceps Rope Pushdown',
        sets: 3, reps: '10–12', rest: '60 s',
        startWeight: 'Mid-stack. Your elbows should not flare.',
        progression: '+1 plate when 12 reps × 3.',
        form: [
          'Elbows pinned to the ribs',
          'Spread the rope at the bottom — hard squeeze 1 second'
        ],
        sub: 'Bench dips (feet elevated).',
        videoQuery: 'triceps rope pushdown form'
      },
      {
        name: 'Overhead Dumbbell Triceps Extension',
        sets: 2, reps: '10–12', rest: '60 s',
        startWeight: 'Start 10 kg. This trains the long head — key for arm size.',
        progression: 'Add a rep each week, +2.5 kg every 2–3 weeks.',
        form: [
          'Elbows tucked, point them at the ceiling',
          'Slow on the way down — feel the stretch'
        ],
        sub: 'Skull crusher (lying triceps extension).',
        videoQuery: 'overhead dumbbell triceps extension form'
      }
    ]
  },

  /* ----------------------------- DAY 2 PULL ---------------------------- */
  {
    id: 'day2',
    name: 'Pull',
    subtitle: 'Back · Biceps · Rear delts',
    focus: 'Back + Biceps + Rear delts',
    duration: 65,
    color: 'from-blue-500/20 to-blue-700/0',
    warmup: [
      '5 min rower or brisk walk',
      'Dead-hang 30 s',
      'Scapular pull-ups 2x8',
      'Light lat pulldown 1x12'
    ],
    notes:
      'Pull with the elbows, not the hands. Your back grows when you stop trying to curl the bar to you.',
    exercises: [
      {
        name: 'Lat Pulldown (wide neutral)',
        sets: 4, reps: '8–10', rest: '90 s',
        startWeight: 'Pick a load that lets you pause at the chest with control.',
        progression: '+1 plate when 10 reps × 4 cleanly.',
        form: [
          'Lean back ~15°, drive elbows to ribs',
          'Pause at the chest, slow on the way up'
        ],
        sub: 'Assisted pull-up if available.',
        videoQuery: 'lat pulldown proper form for beginners'
      },
      {
        name: 'Chest-Supported Dumbbell Row',
        sets: 3, reps: '8–10', rest: '90 s',
        startWeight: 'Start 12.5 kg. Bench at 30°, chest pressed in.',
        progression: '+2.5 kg per dumbbell every 2 weeks if reps stay clean.',
        form: [
          'Row with the elbows, not the biceps',
          'Pause 1 s at the top — squeeze the shoulder blades'
        ],
        sub: 'Single-arm dumbbell row on bench.',
        videoQuery: 'chest supported dumbbell row form'
      },
      {
        name: 'Seated Cable Row (close grip)',
        sets: 3, reps: '10–12', rest: '75 s',
        startWeight: 'Mid-stack. Avoid leaning back excessively.',
        progression: 'Add a rep per session, then a plate.',
        form: [
          'Sit tall, shoulders down',
          'Pull until handle touches lower abs, not the chest'
        ],
        sub: 'Bent-over barbell row.',
        videoQuery: 'seated cable row close grip form'
      },
      {
        name: 'Face Pull',
        sets: 3, reps: '12–15', rest: '60 s',
        startWeight: 'Light. Rear delts respond to volume, not load.',
        progression: 'Reps first, weight later.',
        form: [
          'Rope to the face, thumbs going behind your ears',
          'Pause 1 s at the back'
        ],
        sub: 'Reverse dumbbell fly.',
        videoQuery: 'face pull proper form rear delts'
      },
      {
        name: 'Incline Dumbbell Curl',
        sets: 3, reps: '10–12', rest: '60 s',
        startWeight: 'Start 6–8 kg. Strict form on incline is humbling.',
        progression: '+1 kg per dumbbell when 12 × 3 clean.',
        form: [
          'Bench at 60°, arms hang straight down',
          'Don’t swing — biceps stretch is the point'
        ],
        sub: 'Standing dumbbell curl.',
        videoQuery: 'incline dumbbell curl form'
      },
      {
        name: 'Hammer Curl',
        sets: 2, reps: '10–12', rest: '60 s',
        startWeight: 'Same dumbbells as the curl above is fine.',
        progression: 'Trail incline curl by one increment.',
        form: ['Neutral grip', 'Slow eccentric — 2 s down'],
        sub: 'Cross-body hammer curl.',
        videoQuery: 'hammer curl form for biceps'
      }
    ]
  },

  /* -------------------------- DAY 3 LEGS + CORE ------------------------ */
  {
    id: 'day3',
    name: 'Legs + Core',
    subtitle: 'Quads · Hamstrings · Glutes · Abs',
    focus: 'Lower body + Core',
    duration: 70,
    color: 'from-moss-500/15 to-emerald-700/0',
    warmup: [
      '5 min bike',
      'Bodyweight squats 2x12',
      'Hip openers — 90/90 each side 5 reps',
      'Glute bridges 2x12'
    ],
    notes:
      'Do not skip leg day even when belly fat is the priority. Bigger legs = bigger calorie burn.',
    exercises: [
      {
        name: 'Goblet Squat (warm-up to working)',
        sets: 3, reps: '10–12', rest: '90 s',
        startWeight: '12.5–15 kg dumbbell. Build technique.',
        progression: '+2.5 kg every 2 weeks.',
        form: [
          'Heels flat, knees track over toes',
          'Chest up, sit between the heels'
        ],
        sub: 'Bodyweight squat to box.',
        videoQuery: 'goblet squat form'
      },
      {
        name: 'Leg Press',
        sets: 4, reps: '10–12', rest: '90 s',
        startWeight: 'Start with the sled + 20 kg per side. No ego loading.',
        progression: '+5 kg per side when 12 × 4 clean.',
        form: [
          'Feet shoulder-width, mid-foot on the platform',
          'Bring knees toward armpits — full range, but lower back stays glued to the pad'
        ],
        sub: 'Hack squat machine.',
        videoQuery: 'leg press proper form beginner'
      },
      {
        name: 'Romanian Deadlift (dumbbell or barbell)',
        sets: 3, reps: '8–10', rest: '90 s',
        startWeight: 'Start light — 30 kg barbell or 12.5 kg dumbbells. RDL technique > load.',
        progression: '+2.5 kg per side every 2 weeks if low back stays neutral.',
        form: [
          'Soft knees, push hips back like closing a car door with your butt',
          'Bar stays close to the legs',
          'Stop when you feel the hamstring stretch — not your lower back'
        ],
        sub: 'Single-leg dumbbell RDL.',
        videoQuery: 'romanian deadlift proper form'
      },
      {
        name: 'Walking Lunges',
        sets: 3, reps: '10 / leg', rest: '75 s',
        startWeight: 'Bodyweight first, then 6 kg dumbbells in each hand.',
        progression: '+2 kg per dumbbell every 2 weeks.',
        form: [
          'Step long, knee tracks over toe',
          'Stand tall — no leaning forward'
        ],
        sub: 'Reverse lunges if knees feel loaded.',
        videoQuery: 'walking lunges form'
      },
      {
        name: 'Seated Leg Curl',
        sets: 3, reps: '10–12', rest: '60 s',
        startWeight: 'Mid-stack. Hamstrings respond to slow eccentrics.',
        progression: 'Reps first, then a plate.',
        form: ['Pause 1 s at full curl', 'Slow on the way back'],
        sub: 'Lying leg curl.',
        videoQuery: 'seated leg curl proper form'
      },
      {
        name: 'Plank',
        sets: 3, reps: '30–45 s', rest: '45 s',
        startWeight: 'Bodyweight. Quality is everything.',
        progression: 'Add 5 s per session until 60 s × 3, then progress to weighted plank.',
        form: [
          'Squeeze glutes, brace abs',
          'Straight line shoulder to ankle — no sagging hip'
        ],
        sub: 'Dead bug 3x10.',
        videoQuery: 'plank proper form abs'
      },
      {
        name: 'Hanging Knee Raise',
        sets: 3, reps: '8–12', rest: '60 s',
        startWeight: 'Bodyweight. Control is the goal.',
        progression: 'Knees → toes-to-bar over 4 weeks.',
        form: [
          'No swinging — exhale as you lift',
          'Curl the pelvis up, not just the knees'
        ],
        sub: 'Lying leg raise.',
        videoQuery: 'hanging knee raise form'
      }
    ]
  },

  /* -------------------------- DAY 4 UPPER FOCUS ------------------------ */
  {
    id: 'day4',
    name: 'Upper Focus',
    subtitle: 'Chest + Back priority · Arms finisher',
    focus: 'Chest + Back priority + Arms',
    duration: 65,
    color: 'from-ember-400/20 to-ember-700/0',
    warmup: [
      '5 min row',
      'Band pull-aparts 2x15',
      'Push-ups 2x10',
      'Light pulldown 1x12'
    ],
    notes:
      'Second exposure of the week to chest and back. Slightly different angles, similar intensity.',
    exercises: [
      {
        name: 'Flat Dumbbell Press',
        sets: 4, reps: '8–10', rest: '90 s',
        startWeight: 'Use 90% of your incline DB load on Day 1.',
        progression: 'Double-progression — same as Day 1.',
        form: [
          'Set the shoulder blades back and down',
          'Lower under control, press in a slight arc'
        ],
        sub: 'Flat barbell bench press.',
        videoQuery: 'flat dumbbell press form'
      },
      {
        name: 'One-Arm Dumbbell Row',
        sets: 4, reps: '8–10', rest: '75 s',
        startWeight: 'Start 15 kg. Knee on bench, free hand on bench.',
        progression: '+2.5 kg every 2 weeks if reps stay clean.',
        form: [
          'Pull elbow toward hip, not shoulder',
          'Stretch fully at the bottom'
        ],
        sub: 'Chest-supported row.',
        videoQuery: 'one arm dumbbell row form'
      },
      {
        name: 'Cable Chest Fly (high to low)',
        sets: 3, reps: '12–15', rest: '60 s',
        startWeight: 'Light. Squeeze, do not press.',
        progression: 'Reps first.',
        form: [
          'Soft elbows, hands meet in front of the hips',
          '1 s squeeze at the bottom'
        ],
        sub: 'Pec deck.',
        videoQuery: 'cable chest fly high to low form'
      },
      {
        name: 'Straight-Arm Pulldown',
        sets: 3, reps: '12–15', rest: '60 s',
        startWeight: 'Lighter than you think.',
        progression: 'Reps before load.',
        form: [
          'Slight forward lean',
          'Pull the bar to the thighs with locked elbows'
        ],
        sub: 'Dumbbell pullover.',
        videoQuery: 'straight arm pulldown form'
      },
      {
        name: 'EZ-Bar Curl',
        sets: 3, reps: '10–12', rest: '60 s',
        startWeight: 'Start with the empty EZ-bar (~7.5 kg).',
        progression: '+2.5 kg total when 12 × 3 clean.',
        form: ['Elbows pinned', 'No hip swing'],
        sub: 'Dumbbell curl.',
        videoQuery: 'ez bar curl proper form'
      },
      {
        name: 'Triceps Dip Machine',
        sets: 3, reps: '10–12', rest: '60 s',
        startWeight: 'Build slowly — elbows are unforgiving.',
        progression: '+1 plate when 12 × 3.',
        form: ['Slight forward lean', 'Don\'t lock out aggressively'],
        sub: 'Bench dips.',
        videoQuery: 'triceps dip machine form'
      }
    ]
  },

  /* ----------------- DAY 5 FULL BODY STRENGTH + CONDITIONING ----------- */
  {
    id: 'day5',
    name: 'Full Body Strength + Conditioning',
    subtitle: 'Compound lifts · Finisher',
    focus: 'Compound lifts + Conditioning',
    duration: 60,
    color: 'from-fuchsia-500/15 to-rose-700/0',
    warmup: [
      '5 min cycle',
      'Air squats 2x12',
      'Push-ups 2x10',
      'Light deadlift warm-up sets — 3 progressive'
    ],
    notes:
      'This day glues the week together. Heavy compound, then a short, sweaty finisher.',
    exercises: [
      {
        name: 'Conventional Deadlift',
        sets: 3, reps: '5', rest: '2–3 min',
        startWeight: 'Start 40–50 kg total. Form > everything for the first 3 weeks.',
        progression: '+2.5 kg per side every 2 weeks if back stays neutral.',
        form: [
          'Bar over mid-foot, shins almost touching',
          'Brace, push the floor away — do not pull',
          'Lock out hips, do not lean back'
        ],
        sub: 'Trap-bar deadlift if available — easier on the back.',
        videoQuery: 'conventional deadlift proper form for beginners'
      },
      {
        name: 'Dumbbell Bench Press',
        sets: 3, reps: '8', rest: '90 s',
        startWeight: 'Use Day 4 load.',
        progression: 'Match progression on Day 4.',
        form: ['Tight shoulder blades', 'Controlled descent'],
        sub: 'Push-up to failure × 3.',
        videoQuery: 'dumbbell bench press form'
      },
      {
        name: 'Lat Pulldown',
        sets: 3, reps: '8–10', rest: '75 s',
        startWeight: 'Match Day 2 working load.',
        progression: 'Match Day 2.',
        form: ['Drive elbows down to ribs'],
        sub: 'Inverted row.',
        videoQuery: 'lat pulldown form'
      },
      {
        name: 'Goblet Squat',
        sets: 3, reps: '10', rest: '75 s',
        startWeight: 'Match Day 3 — keep tempo controlled.',
        progression: '+2.5 kg every 2 weeks.',
        form: ['Heels flat, chest tall'],
        sub: 'Box squat.',
        videoQuery: 'goblet squat form'
      },
      {
        name: 'Finisher: Kettlebell / Dumbbell Swings',
        sets: 4, reps: '15', rest: '45 s',
        startWeight: 'Start 8–10 kg KB. Hips drive the bell.',
        progression: '+2 kg every 2 weeks once form is dialled.',
        form: [
          'Hinge — not a squat',
          'Snap hips, the bell floats',
          'Don’t lift with the shoulders'
        ],
        sub: 'Stationary bike intervals — 30 s hard / 30 s easy × 8.',
        videoQuery: 'kettlebell swing proper form'
      }
    ]
  }
]

// Default 5-day weekly schedule.
// Indexed Mon–Sun; each entry references a day id or 'rest'.
export const weeklySchedule = {
  Mon: 'day1',
  Tue: 'day2',
  Wed: 'rest',
  Thu: 'day3',
  Fri: 'day4',
  Sat: 'day5',
  Sun: 'rest'
}
