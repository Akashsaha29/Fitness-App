// Default profile prefilled per the brief.
// Editable via Settings — persisted to localStorage.

export const defaultUser = {
  name: 'Akash',
  gender: 'male',
  age: 27,
  heightFt: 5.6,          // 5'6" approx
  heightCm: 168,          // 5'6" ≈ 168 cm
  weightKg: 78.8,
  targetWeightKg: 71,     // 70–72 mid
  goal: 'Reduce belly fat, gain muscle, get stronger',
  primaryFocus: ['Belly fat', 'Chest', 'Shoulders', 'Biceps', 'Triceps'],
  gymAccess: 'Full gym',
  trainingDaysPerWeek: 5,
  sessionMinutes: 65,
  injuries: 'None',
  job: 'Sitting job',
  sleepHoursTarget: 7,
  diet: 'Indian veg + non-veg',
  living: 'PG / hostel',
  budgetFocus: 'Low cost, practical',
  supplements: ['Whey protein', 'Creatine', 'Calcium D3', 'Multivitamin'],
  trainsAlone: true,
  cigarettesPerDay: 1.5,
  wantsToQuitSmoking: true,
  startDateISO: new Date().toISOString().slice(0, 10),
  weeksPlan: 8,

  // Daily targets the dashboard tracks against
  targets: {
    proteinG: 140,         // ~1.7 g / kg target body weight
    waterL: 3.5,
    stepsK: 8,
    sleepH: 7,
    cigarettes: 0          // goal
  }
}

// Estimated calorie target for a slight cut while preserving muscle.
// We don't preach extremes — modest deficit, high protein, walk daily.
export const calorieTargets = {
  trainingDay: 2050,
  restDay: 1850,
  protein: 140,
  carbs: 200,
  fat: 55
}
