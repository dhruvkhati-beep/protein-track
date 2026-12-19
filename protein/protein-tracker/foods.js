// Indian & Everyday Fitness Food Database
// All macros are normalized per 100g (or 100ml for liquids) for exact gram/unit calculation.

window.DEFAULT_FOODS = [
  {
    id: 'soya-chunks-dry',
    name: 'Soya Chunks (Dry / Nutrela)',
    hiName: 'सोया चंक्स (सूखा वजन)',
    aliases: 'soya cuncks chunks wadi nutrela soybean badi',
    emoji: '🫘',
    category: 'high-protein',
    per100g: { protein: 52, calories: 345, carbs: 33, fat: 0.5 },
    units: [
      { label: '50g Dry (~150g Boiled)', grams: 50 },
      { label: '30g (1 Cup Dry)', grams: 30 },
      { label: '100g Dry', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Hamesha dry (kacha) weight measure karein — boil hone ke baad weight 3x badh jata hai par protein utna hi rehta hai.'
  },
  {
    id: 'soya-chunks-boiled',
    name: 'Soya Chunks (Boiled & Squeezed)',
    hiName: 'उबले हुए सोया चंक्स',
    aliases: 'soya boiled cooked cuncks chunks',
    emoji: '🍲',
    category: 'high-protein',
    per100g: { protein: 17.3, calories: 115, carbs: 11, fat: 0.2 },
    units: [
      { label: '150g Boiled (50g Dry)', grams: 150 },
      { label: '100g Boiled', grams: 100 },
      { label: '200g Boiled', grams: 200 }
    ],
    defaultUnitIndex: 0,
    note: '50g dry soya boil hokar lagbhag 150g banta hai (26g protein).'
  },
  {
    id: 'pintola-pb-natural',
    name: 'Pintola Peanut Butter (All Natural)',
    hiName: 'पिंटोला पीनट बटर (नेचुरल)',
    aliases: 'pintola pb peanut butter crunchy creamy',
    emoji: '🥜',
    category: 'nuts-seeds',
    per100g: { protein: 30, calories: 620, carbs: 16, fat: 50 },
    units: [
      { label: '2 Tbsp (32g Serving)', grams: 32 },
      { label: '1 Tbsp (16g)', grams: 16 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '1 serving (32g / 2 tbsp) me ~9.6g protein aur 198 kcal milte hain.'
  },
  {
    id: 'pintola-pb-high-protein',
    name: 'Pintola High Protein Peanut Butter',
    hiName: 'पिंटोला हाई प्रोटीन पीनट बटर',
    aliases: 'pintola high protein pb peanut butter dark chocolate',
    emoji: '💪',
    category: 'nuts-seeds',
    per100g: { protein: 35, calories: 578, carbs: 18, fat: 41 },
    units: [
      { label: '2 Tbsp (32g Serving)', grams: 32 },
      { label: '1 Tbsp (16g)', grams: 16 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Added whey/peanut protein variant: 32g serving me ~11.2g protein milta hai.'
  },
  {
    id: 'pintola-high-protein-oats',
    name: 'Pintola High Protein Oats',
    hiName: 'पिंटोला हाई प्रोटीन ओट्स',
    aliases: 'pintola ots oats protein oats chocolate',
    emoji: '🥣',
    category: 'grains',
    per100g: { protein: 22, calories: 385, carbs: 60, fat: 6 },
    units: [
      { label: '50g Bowl', grams: 50 },
      { label: '40g Serving', grams: 40 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '50g bowl me 11g protein! Milk ya whey ke saath aur zyada protein banta hai.'
  },
  {
    id: 'rolled-oats',
    name: 'Rolled / Normal Oats (Quaker etc.)',
    hiName: 'सादा ओट्स',
    aliases: 'ots oats quaker saffola masala oats',
    emoji: '🌾',
    category: 'grains',
    per100g: { protein: 13.5, calories: 389, carbs: 66, fat: 7 },
    units: [
      { label: '50g (1/2 Cup)', grams: 50 },
      { label: '40g Bowl', grams: 40 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Complex carbs aur fiber ka best breakfast source.'
  },
  {
    id: 'bhuna-chana',
    name: 'Roasted Chana (Bhuna Chana)',
    hiName: 'भुना चना',
    aliases: 'chana bhuna roasted bengal gram sattu',
    emoji: '🟡',
    category: 'high-protein',
    per100g: { protein: 19, calories: 369, carbs: 58, fat: 5 },
    units: [
      { label: '50g (1 Mutthi / Cup)', grams: 50 },
      { label: '30g Snack Pack', grams: 30 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Sasta aur high-protein snack! 50g me ~9.5g protein milta hai.'
  },
  {
    id: 'kala-chana-boiled',
    name: 'Kala Chana (Boiled)',
    hiName: 'उबला काला चना',
    aliases: 'chana kala boiled black chickpeas chhole',
    emoji: '🟤',
    category: 'high-protein',
    per100g: { protein: 8.9, calories: 164, carbs: 27, fat: 2.6 },
    units: [
      { label: '150g (1 Katori Boiled)', grams: 150 },
      { label: '100g Boiled', grams: 100 },
      { label: '200g Bowl', grams: 200 }
    ],
    defaultUnitIndex: 0,
    note: 'Subah bheega/ubla chana nimbu-pyaz ke saath great fiber + protein deta hai.'
  },
  {
    id: 'whole-egg',
    name: 'Whole Egg (Boiled / Omelette)',
    hiName: 'पूरा अंडा',
    aliases: 'egg anda eggs boiled omelette bhurji',
    emoji: '🥚',
    category: 'eggs-dairy',
    per100g: { protein: 12.6, calories: 144, carbs: 0.7, fat: 9.5 },
    units: [
      { label: '1 Large Egg (50g)', grams: 50 },
      { label: '2 Eggs (100g)', grams: 100 },
      { label: '3 Eggs (150g)', grams: 150 }
    ],
    defaultUnitIndex: 0,
    note: '1 whole egg = ~6.3g complete protein aur 72 kcal (without extra oil/butter).'
  },
  {
    id: 'egg-white',
    name: 'Egg White (Only Safedi)',
    hiName: 'अंडे की सफेदी',
    aliases: 'egg white safedi anda protein',
    emoji: '🍳',
    category: 'eggs-dairy',
    per100g: { protein: 11, calories: 52, carbs: 0.7, fat: 0.2 },
    units: [
      { label: '1 Egg White (33g)', grams: 33 },
      { label: '4 Egg Whites (132g)', grams: 132 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Pure lean protein! 4 egg whites me ~14.5g protein aur sirf 69 kcal.'
  },
  {
    id: 'wheat-roti',
    name: 'Wheat Roti / Chapati (No Ghee)',
    hiName: 'गेहूँ की रोटी',
    aliases: 'roti chapati phulka gehu wheat bread',
    emoji: '🫓',
    category: 'grains',
    per100g: { protein: 8.5, calories: 297, carbs: 56, fat: 3.5 },
    units: [
      { label: '1 Medium Roti (35g)', grams: 35 },
      { label: '1 Large Roti (50g)', grams: 50 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '1 medium roti me ~3g protein aur ~104 kcal. Ghee lagane par +45 kcal/tsp add karein.'
  },
  {
    id: 'rice-cooked',
    name: 'Chawal / White Rice (Cooked)',
    hiName: 'पका हुआ चावल',
    aliases: 'chawal chaval rice bhat steamed jeera',
    emoji: '🍚',
    category: 'grains',
    per100g: { protein: 2.7, calories: 130, carbs: 28, fat: 0.3 },
    units: [
      { label: '1 Katori / Bowl (150g)', grams: 150 },
      { label: '1 Plate (250g)', grams: 250 },
      { label: '100g Cooked', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '150g cooked rice me ~4.1g protein aur 195 kcal. Fast energy source.'
  },
  {
    id: 'rice-raw',
    name: 'Chawal / White Rice (Raw / Kaccha)',
    hiName: 'कच्चा चावल',
    aliases: 'chawal chaval raw rice dry',
    emoji: '🌾',
    category: 'grains',
    per100g: { protein: 7.1, calories: 365, carbs: 80, fat: 0.7 },
    units: [
      { label: '100g Raw (~280g Cooked)', grams: 100 },
      { label: '50g Raw (~140g Cooked)', grams: 50 }
    ],
    defaultUnitIndex: 0,
    note: 'Agar kitchen scale se kaccha chawal measure karte ho toh ye select karein.'
  },
  {
    id: 'poha-cooked',
    name: 'Poha (Cooked Kanda / Veg Poha)',
    hiName: 'पका हुआ पोहा',
    aliases: 'poha chivda breakfast kanda poha',
    emoji: '🍛',
    category: 'grains',
    per100g: { protein: 2.5, calories: 130, carbs: 24, fat: 2.5 },
    units: [
      { label: '1 Plate (200g)', grams: 200 },
      { label: '1 Bowl (150g)', grams: 150 },
      { label: '100g Cooked', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Agar poha me mungfali/sev zyada dala hai toh Mungfali alag se add karein.'
  },
  {
    id: 'poha-dry',
    name: 'Poha (Dry Flattened Rice)',
    hiName: 'सूखा पोहा',
    aliases: 'poha dry raw flattened rice',
    emoji: '🥣',
    category: 'grains',
    per100g: { protein: 6.6, calories: 358, carbs: 77, fat: 1.2 },
    units: [
      { label: '60g Dry (1 Plate)', grams: 60 },
      { label: '100g Dry', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '60g dry poha banne ke baad ~180-200g cooked poha banta hai.'
  },
  {
    id: 'mungfali',
    name: 'Mungfali / Roasted Peanuts',
    hiName: 'भुनी मूंगफली',
    aliases: 'mungfali moongfali peanuts singdana groundnut',
    emoji: '🥜',
    category: 'nuts-seeds',
    per100g: { protein: 25.8, calories: 585, carbs: 16, fat: 49 },
    units: [
      { label: '30g (1 Mutthi)', grams: 30 },
      { label: '50g', grams: 50 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '30g mungfali me ~7.7g protein aur healthy fats hote hain (calorie-dense hai).'
  },
  {
    id: 'amrud',
    name: 'Amrud / Guava (Fresh)',
    hiName: 'अमरूद',
    aliases: 'amrud amrood guava jamfal peru fruit',
    emoji: '🍐',
    category: 'fruits',
    per100g: { protein: 2.6, calories: 68, carbs: 14, fat: 1 },
    units: [
      { label: '1 Medium Amrud (150g)', grams: 150 },
      { label: '1 Large Amrud (220g)', grams: 220 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Fruits me sabse high protein & Vitamin C! 1 amrud me ~3.9g protein + high fiber.'
  },
  {
    id: 'paneer',
    name: 'Paneer (Fresh Cottage Cheese)',
    hiName: 'पनीर',
    aliases: 'paneer cottage cheese dairy',
    emoji: '🧀',
    category: 'eggs-dairy',
    per100g: { protein: 18, calories: 265, carbs: 3.5, fat: 20 },
    units: [
      { label: '100g', grams: 100 },
      { label: '50g', grams: 50 },
      { label: '200g', grams: 200 }
    ],
    defaultUnitIndex: 0,
    note: 'Vegetarian protein powerhouse: 100g = 18g protein.'
  },
  {
    id: 'milk-toned',
    name: 'Toned Milk (Doodh)',
    hiName: 'टोंड दूध',
    aliases: 'milk doodh dudh toned dairy',
    emoji: '🥛',
    category: 'eggs-dairy',
    per100g: { protein: 3.2, calories: 60, carbs: 4.8, fat: 3 },
    units: [
      { label: '1 Glass (250ml)', grams: 250 },
      { label: '1 Cup (150ml)', grams: 150 },
      { label: '500ml (1/2 Litre)', grams: 500 }
    ],
    defaultUnitIndex: 0,
    note: '1 glass (250ml) toned milk = 8g protein aur 150 kcal.'
  },
  {
    id: 'milk-full-cream',
    name: 'Full Cream Milk (Buffalo/Amul Gold)',
    hiName: 'फुल क्रीम दूध',
    aliases: 'milk doodh full cream buffalo amul gold',
    emoji: '🥛',
    category: 'eggs-dairy',
    per100g: { protein: 3.3, calories: 88, carbs: 4.8, fat: 6 },
    units: [
      { label: '1 Glass (250ml)', grams: 250 },
      { label: '1 Cup (150ml)', grams: 150 },
      { label: '500ml', grams: 500 }
    ],
    defaultUnitIndex: 0,
    note: 'Bulking ke liye best: 250ml me ~8.3g protein aur 220 kcal.'
  },
  {
    id: 'dahi',
    name: 'Dahi / Curd (Plain)',
    hiName: 'दही',
    aliases: 'dahi curd yogurt raita',
    emoji: '🥣',
    category: 'eggs-dairy',
    per100g: { protein: 3.5, calories: 60, carbs: 4.7, fat: 3 },
    units: [
      { label: '1 Katori (150g)', grams: 150 },
      { label: '100g', grams: 100 },
      { label: '250g Bowl', grams: 250 }
    ],
    defaultUnitIndex: 0,
    note: 'Gut health aur digestion ke liye daily 1 katori dahi best hai.'
  },
  {
    id: 'whey-protein',
    name: 'Whey Protein Powder',
    hiName: 'व्हे प्रोटीन',
    aliases: 'whey protein scoop supplement isolate concentrate',
    emoji: '🥤',
    category: 'high-protein',
    per100g: { protein: 80, calories: 400, carbs: 7, fat: 5 },
    units: [
      { label: '1 Scoop (30g)', grams: 30 },
      { label: '1.5 Scoop (45g)', grams: 45 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '1 scoop (30g) = ~24g fast-digesting protein aur sirf 120 kcal.'
  },
  {
    id: 'dal-cooked',
    name: 'Dal (Moong / Toor Cooked)',
    hiName: 'पकी हुई दाल',
    aliases: 'dal daal moong toor masoor tadka',
    emoji: '🍲',
    category: 'high-protein',
    per100g: { protein: 4.8, calories: 105, carbs: 15, fat: 2.8 },
    units: [
      { label: '1 Katori (150g)', grams: 150 },
      { label: '1 Big Bowl (250g)', grams: 250 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '1 katori dal me ~7.2g protein milta hai. Chawal ke saath complete amino acid banta hai.'
  },
  {
    id: 'moong-sprouts',
    name: 'Moong Sprouts (Ankurit Moong)',
    hiName: 'अंकुरित मूंग',
    aliases: 'sprouts moong ankurit salad',
    emoji: '🌱',
    category: 'high-protein',
    per100g: { protein: 7, calories: 80, carbs: 12, fat: 0.5 },
    units: [
      { label: '100g Bowl', grams: 100 },
      { label: '150g Bowl', grams: 150 }
    ],
    defaultUnitIndex: 0,
    note: 'Low calorie + high nutrition morning snack.'
  },
  {
    id: 'sattu',
    name: 'Chana Sattu Powder',
    hiName: 'चने का सत्तू',
    aliases: 'sattu chana drink powder desi protein',
    emoji: '🥤',
    category: 'high-protein',
    per100g: { protein: 20.6, calories: 375, carbs: 63, fat: 5.2 },
    units: [
      { label: '50g (3-4 Tbsp)', grams: 50 },
      { label: '30g (2 Tbsp)', grams: 30 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Desi protein shake! 50g sattu = ~10.3g protein aur 188 kcal.'
  },
  {
    id: 'chicken-breast',
    name: 'Chicken Breast (Cooked / Boiled)',
    hiName: 'चिकन ब्रेस्ट',
    aliases: 'chicken breast nonveg meat',
    emoji: '🍗',
    category: 'high-protein',
    per100g: { protein: 31, calories: 165, carbs: 0, fat: 3.6 },
    units: [
      { label: '100g Cooked', grams: 100 },
      { label: '150g Cooked', grams: 150 },
      { label: '200g Cooked', grams: 200 }
    ],
    defaultUnitIndex: 0,
    note: 'Highest lean protein: 100g cooked chicken breast = 31g protein.'
  },
  {
    id: 'rajma-cooked',
    name: 'Rajma (Boiled / Curry)',
    hiName: 'राजमा',
    aliases: 'rajma kidney beans chawal',
    emoji: '🫘',
    category: 'high-protein',
    per100g: { protein: 8.7, calories: 127, carbs: 22.8, fat: 0.5 },
    units: [
      { label: '1 Katori (150g)', grams: 150 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '1 katori boiled rajma me ~13g protein aur 190 kcal.'
  },
  {
    id: 'banana',
    name: 'Banana (Kela)',
    hiName: 'केला',
    aliases: 'banana kela fruit preworkout',
    emoji: '🍌',
    category: 'fruits',
    per100g: { protein: 1.1, calories: 89, carbs: 23, fat: 0.3 },
    units: [
      { label: '1 Medium Kela (120g)', grams: 120 },
      { label: '2 Kele (240g)', grams: 240 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Pre-workout instant energy ke liye best.'
  },
  {
    id: 'almonds',
    name: 'Almonds (Badam)',
    hiName: 'बादाम',
    aliases: 'badam almonds dry fruits nuts',
    emoji: '🌰',
    category: 'nuts-seeds',
    per100g: { protein: 21, calories: 579, carbs: 22, fat: 50 },
    units: [
      { label: '10 Badam (~12g)', grams: 12 },
      { label: '20 Badam (~24g)', grams: 24 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '10 badam me ~2.5g protein aur 69 kcal hote hain.'
  },
  {
    id: 'besan-chilla',
    name: 'Besan Chilla',
    hiName: 'बेसन चीला',
    aliases: 'besan chilla cheela breakfast',
    emoji: '🥞',
    category: 'grains',
    per100g: { protein: 9.5, calories: 200, carbs: 24, fat: 7 },
    units: [
      { label: '1 Medium Chilla (70g)', grams: 70 },
      { label: '2 Chille (140g)', grams: 140 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: 'Paneer stuffing ke saath protein aur badh jata hai!'
  },
  {
    id: 'brown-bread',
    name: 'Brown / Whole Wheat Bread',
    hiName: 'ब्राउन ब्रेड',
    aliases: 'bread brown wheat sandwich toast',
    emoji: '🍞',
    category: 'grains',
    per100g: { protein: 9.5, calories: 250, carbs: 47, fat: 3.2 },
    units: [
      { label: '2 Slices (60g)', grams: 60 },
      { label: '1 Slice (30g)', grams: 30 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '2 slices bread + 2 tbsp Pintola PB = ~15g protein quick snack!'
  },
  {
    id: 'ghee-oil',
    name: 'Desi Ghee / Cooking Oil',
    hiName: 'देसी घी / तेल',
    aliases: 'ghee oil makkhan butter fat',
    emoji: '🧈',
    category: 'nuts-seeds',
    per100g: { protein: 0, calories: 900, carbs: 0, fat: 100 },
    units: [
      { label: '1 Tsp / Chammach (5g)', grams: 5 },
      { label: '1 Tbsp (15g)', grams: 15 },
      { label: '100g', grams: 100 }
    ],
    defaultUnitIndex: 0,
    note: '1 chammach (5g) ghee = 45 kcal. Khane me dalne par zaroor track karein.'
  }
];
