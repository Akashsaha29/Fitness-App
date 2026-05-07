// PG / hostel friendly weekly diet — low cost, Indian, realistic.
// Built around a moderate protein target (~140 g) and a slight calorie deficit on rest days.

export const dailyMealStructure = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    time: '8:00–9:00 am',
    purpose: 'Set the day. Protein + slow carbs.',
    options: [
      '3 boiled eggs + 1 banana + 1 glass milk',
      'Masala oats (40 g) cooked in milk + 6 boiled egg whites',
      'Curd–oats bowl (oats 40 g + curd 200 g + 1 tsp peanut butter)'
    ],
    proteinG: 25,
    cost: '₹35–55'
  },
  {
    id: 'mid-morning',
    label: 'Mid-Morning',
    time: '11:00 am',
    purpose: 'Hold hunger till lunch.',
    options: [
      '1 apple + roasted chana (30 g)',
      '1 boiled egg + black coffee',
      'Cucumber + small handful peanuts (20 g)'
    ],
    proteinG: 8,
    cost: '₹15–25'
  },
  {
    id: 'lunch',
    label: 'Lunch',
    time: '1:30–2:30 pm',
    purpose: 'Biggest meal. Protein > carbs > fat order.',
    options: [
      '2 roti + dal (1 katori) + 100 g paneer/chicken + salad',
      '1 cup rice + dal + 100 g chicken curry + salad',
      'Curd-rice (200 g curd + 1 cup rice) + 100 g paneer side'
    ],
    proteinG: 35,
    cost: '₹70–110'
  },
  {
    id: 'pre-workout',
    label: 'Pre-Workout',
    time: '60–45 min before gym',
    purpose: 'Easy energy. Don’t go in starving or stuffed.',
    options: [
      '1 banana + black coffee',
      '1 slice brown bread + peanut butter (1 tsp)',
      '1 small bowl curd + roasted chana (20 g)'
    ],
    proteinG: 8,
    cost: '₹15–25'
  },
  {
    id: 'post-workout',
    label: 'Post-Workout',
    time: 'Within 60 min after gym',
    purpose: 'Protein + simple carbs.',
    options: [
      '1 scoop whey (~24 g) + 1 banana',
      '5 boiled egg whites + 1 small fruit',
      '200 g curd + 30 g jaggery / 1 banana'
    ],
    proteinG: 25,
    cost: '₹35–60'
  },
  {
    id: 'dinner',
    label: 'Dinner',
    time: '8:00–9:30 pm',
    purpose: 'Protein-led, lighter carbs.',
    options: [
      '2 roti + 100 g paneer bhurji + salad',
      '100 g grilled chicken + green vegetable + salad',
      'Soy chunks 50 g (dry) curry + 1 roti + salad'
    ],
    proteinG: 32,
    cost: '₹65–100'
  },
  {
    id: 'before-bed',
    label: 'Before Bed (optional)',
    time: '15 min before sleep',
    purpose: 'Slow protein for overnight recovery.',
    options: [
      '1 glass milk (slow protein)',
      '200 g curd',
      'Casein scoop if available'
    ],
    proteinG: 12,
    cost: '₹15–30'
  }
]

// Weekly framework — Mon–Sun, each day picks 1 option from each meal.
export const weeklyDietFramework = [
  {
    day: 'Monday',
    blueprint: 'Eggs breakfast · Paneer lunch · Chicken dinner',
    proteinG: 145,
    cost: '₹230–300'
  },
  {
    day: 'Tuesday',
    blueprint: 'Oats breakfast · Dal+rice lunch · Paneer dinner',
    proteinG: 138,
    cost: '₹210–280'
  },
  {
    day: 'Wednesday',
    blueprint: 'Curd-oats breakfast · Chicken lunch · Soy chunks dinner',
    proteinG: 150,
    cost: '₹220–290'
  },
  {
    day: 'Thursday',
    blueprint: 'Eggs breakfast · Paneer lunch · Chicken dinner',
    proteinG: 148,
    cost: '₹240–310'
  },
  {
    day: 'Friday',
    blueprint: 'Masala oats breakfast · Curd-rice lunch · Paneer dinner',
    proteinG: 135,
    cost: '₹210–280'
  },
  {
    day: 'Saturday',
    blueprint: 'Eggs breakfast · Chicken lunch · Eggs dinner',
    proteinG: 152,
    cost: '₹250–320'
  },
  {
    day: 'Sunday',
    blueprint: 'Free breakfast · Home-style lunch · Paneer dinner',
    proteinG: 130,
    cost: '₹200–280'
  }
]

// Visual food cards for the food gallery.
// Image URLs use Unsplash source keyword endpoint as placeholders.
export const foodCards = [
  {
    name: 'Eggs',
    img: 'https://images.unsplash.com/photo-1607690424560-35d967d6ad7f?w=600&q=70',
    benefit: '6 g protein / egg, all amino acids',
    when: 'Breakfast, post-workout, dinner',
    why: 'Cheapest complete protein in India. ~₹6/egg.',
    budget: '₹6–8 each',
    tag: 'Protein hero'
  },
  {
    name: 'Oats',
    img: 'https://images.unsplash.com/photo-1517593456814-fff96e5e0f74?w=600&q=70',
    benefit: 'Slow carbs + 5 g protein / 40 g',
    when: 'Breakfast, pre-workout',
    why: 'Sustained energy without spiking sugar.',
    budget: '₹150–200 / kg',
    tag: 'Slow carb'
  },
  {
    name: 'Paneer',
    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=70',
    benefit: '18 g protein / 100 g',
    when: 'Lunch, dinner',
    why: 'Veg protein anchor. Eat with veggies, not gravy.',
    budget: '₹80–100 / 200 g',
    tag: 'Veg protein'
  },
  {
    name: 'Soy Chunks',
    img: 'https://images.unsplash.com/photo-1564984572-77f7b58a7920?w=600&q=70',
    benefit: '52 g protein / 100 g (dry)',
    when: 'Lunch or dinner',
    why: 'Highest protein per rupee in Indian veg food.',
    budget: '₹40–60 / 200 g',
    tag: 'Cheapest veg protein'
  },
  {
    name: 'Curd',
    img: 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=600&q=70',
    benefit: '11 g protein / 200 g',
    when: 'Any meal, especially summer',
    why: 'Gut, hydration, protein — all in one.',
    budget: '₹35–45 / 400 g',
    tag: 'Gut + protein'
  },
  {
    name: 'Bananas',
    img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=600&q=70',
    benefit: '~110 kcal, fast carbs, potassium',
    when: 'Pre-workout, post-workout',
    why: 'Cheapest pre-workout carb. Easy on the gut.',
    budget: '₹6–10 each',
    tag: 'Fast carb'
  },
  {
    name: 'Apples',
    img: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=70',
    benefit: 'Fiber + micronutrients, kills cravings',
    when: 'Mid-morning, evening',
    why: 'Snack you can chew slowly — kills the cigarette urge.',
    budget: '₹15–25 each',
    tag: 'Hunger killer'
  },
  {
    name: 'Roasted Chana',
    img: 'https://images.unsplash.com/photo-1599909533618-a9bd66bb13ce?w=600&q=70',
    benefit: '20 g protein / 100 g',
    when: 'Mid-morning, evening',
    why: 'Pocket-sized protein snack. Crunch beats biscuits.',
    budget: '₹120–150 / 500 g',
    tag: 'Snack swap'
  },
  {
    name: 'Peanuts',
    img: 'https://images.unsplash.com/photo-1567892737950-30c4db905f81?w=600&q=70',
    benefit: 'Healthy fats + protein',
    when: 'Mid-morning, salad topping',
    why: 'Use 20 g portions — calorie-dense.',
    budget: '₹120 / 500 g',
    tag: 'Good fat'
  },
  {
    name: 'Dal',
    img: 'https://images.unsplash.com/photo-1604908554007-1a4fb019fd35?w=600&q=70',
    benefit: '7 g protein / katori',
    when: 'Lunch, dinner',
    why: 'Cheap, filling, pairs with everything.',
    budget: '₹15 / katori at the mess',
    tag: 'Indian staple'
  },
  {
    name: 'Rice',
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=70',
    benefit: 'Easy carb fuel',
    when: 'Lunch, post-workout',
    why: 'Don’t fear rice — control the bowl size.',
    budget: '₹50–70 / kg',
    tag: 'Energy carb'
  },
  {
    name: 'Roti',
    img: 'https://images.unsplash.com/photo-1626500155159-45e0bce03b03?w=600&q=70',
    benefit: '~70 kcal, 3 g protein each',
    when: 'Lunch, dinner',
    why: 'Whole-wheat keeps you full longer.',
    budget: '₹6–8 / roti',
    tag: 'Slow carb'
  },
  {
    name: 'Chicken',
    img: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3b?w=600&q=70',
    benefit: '27 g protein / 100 g',
    when: 'Lunch, dinner',
    why: 'Best lean non-veg protein source.',
    budget: '₹220–260 / kg',
    tag: 'Lean meat'
  }
]

// Multi-kettle / electric kettle recipes
export const kettleRecipes = [
  {
    id: 'boiled-eggs',
    name: 'Boiled Eggs (Soft / Hard)',
    proteinG: 18,
    bestFor: 'Breakfast, snack',
    ingredients: ['3 eggs', 'Water (enough to cover)', 'Pinch salt'],
    steps: [
      'Place 3 eggs in the kettle, cover with water, add salt.',
      'Boil — soft 6 min, hard 10 min after the kettle clicks off.',
      'Drain, run under cold water, peel.'
    ],
    videoQuery: 'electric kettle boiled eggs hostel'
  },
  {
    id: 'masala-oats',
    name: 'Masala Oats',
    proteinG: 16,
    bestFor: 'Breakfast',
    ingredients: [
      '40 g rolled oats',
      '1 cup milk or water',
      'Chopped onion, tomato, green chili',
      '1 tsp turmeric, salt, black pepper',
      'Optional: 5 boiled egg whites'
    ],
    steps: [
      'Boil 1 cup milk/water in the kettle.',
      'Add oats, onion, tomato, spices.',
      'Stir and cook 4–5 min until creamy.',
      'Top with egg whites for protein bump.'
    ],
    videoQuery: 'electric kettle masala oats recipe'
  },
  {
    id: 'paneer-bowl',
    name: 'Paneer Bowl',
    proteinG: 22,
    bestFor: 'Lunch, dinner',
    ingredients: [
      '100 g paneer cubes',
      'Half cup water',
      'Onion, tomato chopped',
      '1 tsp ginger-garlic paste',
      'Salt, garam masala, turmeric, chili'
    ],
    steps: [
      'Boil onion, tomato, paste, spices in kettle 3 min.',
      'Add paneer, simmer 3 more minutes.',
      'Serve with 1 roti or eat as is.'
    ],
    videoQuery: 'electric kettle paneer recipe hostel'
  },
  {
    id: 'soy-chunks',
    name: 'Soy Chunks Bowl',
    proteinG: 26,
    bestFor: 'Dinner, lean day',
    ingredients: [
      '50 g dry soy chunks',
      'Hot water for soaking',
      'Onion, tomato, masala',
      'Salt, turmeric, chili powder'
    ],
    steps: [
      'Soak soy in hot water from kettle 10 min, drain.',
      'Boil onion, tomato, spices in kettle 3 min.',
      'Add soy, cook 5 min until tender.',
      'Cheap, very high protein, very filling.'
    ],
    videoQuery: 'electric kettle soya chunks recipe'
  },
  {
    id: 'kettle-scrambled',
    name: 'Scrambled Eggs in Kettle',
    proteinG: 20,
    bestFor: 'Breakfast',
    ingredients: [
      '3 eggs',
      'Pinch salt, pepper, turmeric',
      'Optional chopped onion / chili'
    ],
    steps: [
      'Beat eggs with seasoning in a bowl.',
      'Pour into a clean dry kettle.',
      'Switch on, stir every 20 s with a spoon for 2–3 min.',
      'Pull off heat — eggs continue to set in residual heat.'
    ],
    videoQuery: 'electric kettle scrambled eggs hostel'
  },
  {
    id: 'curd-oats-bowl',
    name: 'Curd-Oats Bowl (No Cook)',
    proteinG: 18,
    bestFor: 'Breakfast, summer',
    ingredients: [
      '40 g rolled oats',
      '200 g curd',
      '1 tsp peanut butter',
      '1 banana sliced'
    ],
    steps: [
      'Mix oats + curd in a bowl, rest 10 min.',
      'Top with peanut butter and banana slices.',
      'Cooling, gut friendly, high protein.'
    ],
    videoQuery: 'overnight curd oats recipe healthy'
  }
]

export const supplementSchedule = [
  {
    name: 'Whey protein',
    when: 'Post-workout, or anytime to plug a protein gap',
    dose: '1 scoop (≈24 g protein)',
    note: 'Not magic — only useful if your daily protein is hard to hit from food.'
  },
  {
    name: 'Creatine monohydrate',
    when: 'Anytime daily, with water',
    dose: '5 g / day, every day',
    note: 'Most researched supplement. Skip the loading phase — just take it daily.'
  },
  {
    name: 'Calcium D3',
    when: 'With breakfast or lunch',
    dose: 'As prescribed (usually 1 tab)',
    note: 'Pair with sunlight when possible.'
  },
  {
    name: 'Multivitamin',
    when: 'After breakfast',
    dose: '1 tab daily',
    note: 'Fills micronutrient gaps when veggie intake is low.'
  }
]

export const stockUpList = [
  { item: 'Eggs (tray of 30)', why: 'Daily breakfast + post-workout', cost: '₹180–220' },
  { item: 'Rolled oats (1 kg)', why: 'Breakfast base for 25 days', cost: '₹150–200' },
  { item: 'Paneer (200 g block)', why: 'Lunch / dinner protein', cost: '₹80–100' },
  { item: 'Soy chunks (200 g)', why: 'Cheap protein anchor', cost: '₹40–60' },
  { item: 'Curd (400 g pouch)', why: 'Daily protein + gut health', cost: '₹35–45' },
  { item: 'Bananas (1 dozen)', why: 'Pre/post workout carbs', cost: '₹60–90' },
  { item: 'Apples (4)', why: 'Hunger snacks + cigarette swap', cost: '₹70–100' },
  { item: 'Roasted chana (500 g)', why: 'Snack swap for biscuits', cost: '₹120–150' },
  { item: 'Peanuts (500 g)', why: 'Healthy fats', cost: '₹120' },
  { item: 'Dal (toor / moong 1 kg)', why: 'Daily veg protein', cost: '₹130–170' },
  { item: 'Whole-wheat atta (5 kg)', why: 'Roti staple', cost: '₹250–300' },
  { item: 'Chicken (per kg)', why: 'Best lean meat', cost: '₹220–260' }
]
