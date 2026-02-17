// recipeData.js - Recipe data structure, sample data, and localStorage management

const STORAGE_KEY = 'recipe-manager-recipes';

// ─── Sample Recipes ───────────────────────────────────────────────────────────

export const sampleRecipes = [
  // ITALIAN
  {
    id: 'recipe-001',
    title: 'Spaghetti Carbonara',
    description: 'A classic Roman pasta dish made with eggs, cheese, pancetta, and black pepper. Rich, creamy, and deeply satisfying.',
    ingredients: [
      '400g spaghetti',
      '200g pancetta or guanciale, diced',
      '4 large eggs',
      '100g Pecorino Romano, finely grated',
      '50g Parmesan, finely grated',
      '2 cloves garlic',
      'Freshly cracked black pepper',
      'Salt for pasta water'
    ],
    instructions: [
      'Bring a large pot of salted water to a boil and cook spaghetti until al dente.',
      'While pasta cooks, fry pancetta in a large pan over medium heat until crispy. Add crushed garlic and cook 1 minute, then remove garlic.',
      'Whisk eggs with grated Pecorino and Parmesan in a bowl. Season generously with black pepper.',
      'Reserve 1 cup of pasta cooking water before draining.',
      'Remove pan from heat. Add drained pasta to the pancetta pan.',
      'Pour egg and cheese mixture over pasta, tossing quickly. Add pasta water a splash at a time to create a creamy sauce.',
      'Serve immediately with extra cheese and black pepper.'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    difficulty: 'medium',
    category: 'Italian',
    tags: ['pasta', 'italian', 'dinner', 'quick', 'classic'],
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600',
    isFavorite: true,
    createdAt: 1700000000000
  },
  {
    id: 'recipe-002',
    title: 'Margherita Pizza',
    description: 'The original Neapolitan pizza topped with San Marzano tomatoes, fresh mozzarella, and basil. Simple perfection.',
    ingredients: [
      '500g pizza dough (store-bought or homemade)',
      '200ml San Marzano tomato sauce',
      '250g fresh mozzarella, torn into pieces',
      'Fresh basil leaves',
      '3 tbsp extra virgin olive oil',
      'Salt and black pepper',
      'Semolina flour for dusting'
    ],
    instructions: [
      'Preheat oven to its maximum temperature (250°C/480°F) with a pizza stone or baking sheet inside.',
      'Stretch dough on a semolina-dusted surface into a 30cm round.',
      'Spread tomato sauce over the base, leaving a 2cm border.',
      'Scatter torn mozzarella pieces over the sauce.',
      'Drizzle with olive oil and season with salt.',
      'Slide pizza onto the hot stone and bake 8–10 minutes until crust is golden and cheese is bubbling.',
      'Remove from oven, top with fresh basil leaves, and serve immediately.'
    ],
    prepTime: 20,
    cookTime: 10,
    servings: 2,
    difficulty: 'easy',
    category: 'Italian',
    tags: ['pizza', 'italian', 'vegetarian', 'dinner', 'classic'],
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
    isFavorite: false,
    createdAt: 1700086400000
  },
  {
    id: 'recipe-003',
    title: 'Mushroom Risotto',
    description: 'Creamy Arborio rice slow-cooked with a medley of wild mushrooms, white wine, and Parmesan. The ultimate Italian comfort food.',
    ingredients: [
      '300g Arborio rice',
      '400g mixed mushrooms (cremini, porcini, shiitake), sliced',
      '1.2L warm vegetable or chicken stock',
      '150ml dry white wine',
      '1 large onion, finely diced',
      '3 cloves garlic, minced',
      '80g Parmesan, grated',
      '50g unsalted butter',
      '3 tbsp olive oil',
      'Fresh thyme leaves',
      'Salt and black pepper'
    ],
    instructions: [
      'Heat stock in a separate saucepan and keep warm on low heat.',
      'Sauté mushrooms in 1 tbsp olive oil over high heat until golden. Season and set aside.',
      'In a wide pan, soften onion in remaining oil over medium heat, about 5 minutes. Add garlic and cook 1 minute.',
      'Add Arborio rice and stir to coat in oil. Toast for 2 minutes.',
      'Pour in wine and stir until absorbed.',
      'Add warm stock one ladle at a time, stirring constantly and waiting until each addition is absorbed before adding the next. Continue 18–20 minutes.',
      'Stir in mushrooms, butter, and Parmesan. Season well.',
      'Let rest 2 minutes, then serve with extra Parmesan.'
    ],
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    difficulty: 'medium',
    category: 'Italian',
    tags: ['rice', 'italian', 'vegetarian', 'dinner', 'mushrooms'],
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600',
    isFavorite: false,
    createdAt: 1700172800000
  },

  // ASIAN
  {
    id: 'recipe-004',
    title: 'Pad Thai',
    description: 'Thailand\'s iconic stir-fried rice noodles with shrimp, tofu, eggs, bean sprouts, and a tangy tamarind sauce.',
    ingredients: [
      '200g flat rice noodles',
      '200g medium shrimp, peeled and deveined',
      '150g firm tofu, cubed',
      '3 eggs',
      '2 cups bean sprouts',
      '3 green onions, sliced',
      '3 tbsp tamarind paste',
      '2 tbsp fish sauce',
      '1 tbsp soy sauce',
      '2 tbsp palm sugar or brown sugar',
      '2 tbsp vegetable oil',
      '4 cloves garlic, minced',
      'Crushed roasted peanuts to serve',
      'Lime wedges to serve',
      'Dried chili flakes to serve'
    ],
    instructions: [
      'Soak rice noodles in warm water for 30 minutes until pliable; drain.',
      'Mix tamarind paste, fish sauce, soy sauce, and sugar into a sauce. Set aside.',
      'Heat 1 tbsp oil in a wok over high heat. Fry tofu until golden; remove.',
      'Add remaining oil, garlic, and shrimp. Cook 1–2 minutes.',
      'Push to side, crack in eggs and scramble lightly.',
      'Add noodles and sauce. Toss everything together over high heat 2–3 minutes.',
      'Fold in tofu, bean sprouts, and green onions.',
      'Serve topped with peanuts, lime wedges, and chili flakes.'
    ],
    prepTime: 40,
    cookTime: 15,
    servings: 2,
    difficulty: 'medium',
    category: 'Asian',
    tags: ['noodles', 'thai', 'asian', 'seafood', 'dinner'],
    imageUrl: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600',
    isFavorite: true,
    createdAt: 1700259200000
  },
  {
    id: 'recipe-005',
    title: 'Chicken Teriyaki',
    description: 'Tender grilled chicken glazed in a sweet and savory teriyaki sauce, served over steamed rice. A Japanese-American staple.',
    ingredients: [
      '4 boneless, skin-on chicken thighs',
      '4 tbsp soy sauce',
      '4 tbsp mirin',
      '2 tbsp sake or dry sherry',
      '1 tbsp brown sugar',
      '1 tsp sesame oil',
      '1 tsp cornstarch mixed with 1 tbsp water',
      'Steamed white rice to serve',
      'Sesame seeds and sliced green onions to garnish'
    ],
    instructions: [
      'Mix soy sauce, mirin, sake, and brown sugar in a bowl to make teriyaki sauce.',
      'Score chicken skin and marinate in half the sauce for 30 minutes.',
      'Heat a pan or grill over medium-high heat. Cook chicken skin-side down 6–7 minutes until skin is crispy.',
      'Flip and cook 4–5 more minutes until cooked through.',
      'Pour remaining sauce into pan. Add cornstarch slurry and cook until sauce thickens and coats chicken.',
      'Drizzle with sesame oil, slice, and serve over rice.',
      'Garnish with sesame seeds and green onions.'
    ],
    prepTime: 40,
    cookTime: 15,
    servings: 4,
    difficulty: 'easy',
    category: 'Asian',
    tags: ['chicken', 'japanese', 'asian', 'dinner', 'gluten-free'],
    imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600',
    isFavorite: false,
    createdAt: 1700345600000
  },
  {
    id: 'recipe-006',
    title: 'Egg Fried Rice',
    description: 'Quick and flavorful Chinese-style fried rice loaded with vegetables, egg, and soy sauce. Perfect for using leftover rice.',
    ingredients: [
      '3 cups cooked day-old jasmine rice',
      '3 eggs, lightly beaten',
      '1 cup frozen peas and carrots',
      '4 green onions, sliced',
      '3 cloves garlic, minced',
      '1 tbsp fresh ginger, grated',
      '3 tbsp soy sauce',
      '1 tbsp oyster sauce',
      '1 tsp sesame oil',
      '2 tbsp vegetable oil'
    ],
    instructions: [
      'Break up cold rice with your hands to separate grains.',
      'Heat wok over high heat until smoking. Add 1 tbsp oil.',
      'Add eggs and scramble quickly; remove before fully set.',
      'Add remaining oil, garlic, and ginger. Stir-fry 30 seconds.',
      'Add peas and carrots; cook 2 minutes.',
      'Add rice and press against wok sides. Let sit 1 minute to char slightly, then toss.',
      'Add soy sauce and oyster sauce; toss to combine.',
      'Return eggs to wok along with green onions. Drizzle sesame oil and toss.',
      'Serve immediately.'
    ],
    prepTime: 5,
    cookTime: 10,
    servings: 3,
    difficulty: 'easy',
    category: 'Asian',
    tags: ['rice', 'chinese', 'asian', 'quick', 'vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600',
    isFavorite: false,
    createdAt: 1700432000000
  },

  // MEXICAN
  {
    id: 'recipe-007',
    title: 'Street Tacos',
    description: 'Authentic Mexican street-style tacos with seasoned carne asada, fresh onion, cilantro, and a squeeze of lime on warm corn tortillas.',
    ingredients: [
      '500g flank steak or skirt steak',
      '12 small corn tortillas',
      '1 white onion, finely diced',
      '1 bunch fresh cilantro, chopped',
      '3 limes',
      '3 cloves garlic, minced',
      '1 tsp cumin',
      '1 tsp smoked paprika',
      '1/2 tsp chili powder',
      '2 tbsp olive oil',
      'Salsa verde to serve',
      'Salt and pepper'
    ],
    instructions: [
      'Mix garlic, cumin, paprika, chili powder, olive oil, salt, and juice of 1 lime into a marinade.',
      'Coat steak in marinade and refrigerate at least 1 hour, up to overnight.',
      'Heat a cast iron pan or grill over high heat. Cook steak 3–4 minutes per side for medium.',
      'Rest steak 5 minutes, then slice thinly against the grain. Chop into small pieces.',
      'Warm tortillas on a dry pan or directly over a gas flame.',
      'Assemble tacos: top each tortilla with meat, onion, and cilantro.',
      'Serve with lime wedges and salsa verde.'
    ],
    prepTime: 70,
    cookTime: 10,
    servings: 4,
    difficulty: 'easy',
    category: 'Mexican',
    tags: ['tacos', 'mexican', 'beef', 'dinner', 'street-food'],
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600',
    isFavorite: false,
    createdAt: 1700518400000
  },
  {
    id: 'recipe-008',
    title: 'Classic Guacamole',
    description: 'Simple, fresh guacamole with ripe avocados, lime juice, cilantro, and jalapeño. Ready in minutes and endlessly versatile.',
    ingredients: [
      '3 ripe Hass avocados',
      '1 lime, juiced',
      '1/2 tsp sea salt',
      '1/2 red onion, finely diced',
      '1 jalapeño, seeds removed, minced',
      '2 Roma tomatoes, diced and seeded',
      '3 tbsp fresh cilantro, chopped',
      '1 clove garlic, minced (optional)'
    ],
    instructions: [
      'Halve avocados, remove pits, and scoop flesh into a bowl.',
      'Add lime juice and salt. Mash to desired consistency — chunky or smooth.',
      'Fold in red onion, jalapeño, tomato, cilantro, and garlic if using.',
      'Taste and adjust seasoning with more lime juice or salt.',
      'Serve immediately or cover with plastic wrap pressed directly to the surface to prevent browning.'
    ],
    prepTime: 10,
    cookTime: 0,
    servings: 6,
    difficulty: 'easy',
    category: 'Mexican',
    tags: ['dip', 'mexican', 'vegan', 'quick', 'snack', 'avocado'],
    imageUrl: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600',
    isFavorite: false,
    createdAt: 1700604800000
  },

  // AMERICAN
  {
    id: 'recipe-009',
    title: 'Classic Cheeseburger',
    description: 'A juicy beef smash burger with melted American cheese, crisp lettuce, tomato, pickles, and special sauce on a toasted brioche bun.',
    ingredients: [
      '600g 80/20 ground beef',
      '4 slices American cheese',
      '4 brioche burger buns',
      '4 leaves iceberg lettuce',
      '1 large tomato, sliced',
      'Dill pickles, sliced',
      '1/2 red onion, thinly sliced',
      '4 tbsp mayonnaise',
      '2 tbsp ketchup',
      '1 tbsp yellow mustard',
      '1 tsp sweet pickle relish',
      'Salt and black pepper',
      '1 tbsp butter'
    ],
    instructions: [
      'Mix mayo, ketchup, mustard, and relish into special sauce. Refrigerate.',
      'Divide beef into 4 portions. Do NOT overwork — leave loosely packed.',
      'Season each portion with salt and pepper.',
      'Heat cast iron skillet over high heat until smoking. Add butter.',
      'Place ball of beef on skillet and smash flat with a spatula. Cook 2 minutes.',
      'Flip, immediately top with cheese. Cook 1 more minute.',
      'Toast buns cut-side down until golden.',
      'Spread sauce on buns. Layer lettuce, tomato, pickle, onion, then patty.'
    ],
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    difficulty: 'easy',
    category: 'American',
    tags: ['burger', 'beef', 'american', 'dinner', 'classic'],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    isFavorite: true,
    createdAt: 1700691200000
  },
  {
    id: 'recipe-010',
    title: 'Creamy Mac and Cheese',
    description: 'Ultra-creamy baked macaroni and cheese with a three-cheese sauce and golden breadcrumb topping. Pure American comfort food.',
    ingredients: [
      '450g elbow macaroni',
      '4 tbsp unsalted butter',
      '4 tbsp all-purpose flour',
      '3 cups whole milk',
      '1 cup heavy cream',
      '2 cups sharp cheddar, grated',
      '1 cup Gruyère, grated',
      '1/2 cup Parmesan, grated',
      '1 tsp Dijon mustard',
      '1/2 tsp smoked paprika',
      'Pinch of cayenne',
      '1 cup panko breadcrumbs',
      '2 tbsp melted butter',
      'Salt and white pepper'
    ],
    instructions: [
      'Cook macaroni in salted water until al dente; drain.',
      'Preheat oven to 180°C/350°F.',
      'Melt butter in saucepan over medium heat. Add flour and whisk 2 minutes to make roux.',
      'Gradually add milk and cream, whisking constantly until smooth and thickened, about 5 minutes.',
      'Remove from heat. Stir in cheddar, Gruyère, mustard, paprika, and cayenne. Season.',
      'Fold in macaroni and transfer to a greased baking dish.',
      'Mix Parmesan with panko and melted butter. Spread over top.',
      'Bake 25 minutes until golden and bubbling. Rest 5 minutes before serving.'
    ],
    prepTime: 15,
    cookTime: 40,
    servings: 6,
    difficulty: 'medium',
    category: 'American',
    tags: ['pasta', 'cheese', 'american', 'comfort-food', 'baked', 'dinner'],
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600',
    isFavorite: false,
    createdAt: 1700777600000
  },

  // DESSERT
  {
    id: 'recipe-011',
    title: 'Chocolate Chip Cookies',
    description: 'Bakery-style chocolate chip cookies with crispy edges, chewy centers, and pools of melted chocolate. The definitive cookie recipe.',
    ingredients: [
      '225g unsalted butter, browned and cooled',
      '200g brown sugar, packed',
      '100g granulated sugar',
      '2 large eggs plus 1 egg yolk',
      '2 tsp vanilla extract',
      '280g all-purpose flour',
      '1 tsp baking soda',
      '1 tsp fine sea salt',
      '300g dark chocolate chips or chopped chocolate (60–70%)',
      'Flaky sea salt for topping'
    ],
    instructions: [
      'Brown butter in a saucepan over medium heat until golden and nutty-smelling. Cool 15 minutes.',
      'Whisk brown butter with both sugars until combined. Beat in eggs, yolk, and vanilla for 2 minutes.',
      'Sift in flour, baking soda, and salt. Fold until just combined.',
      'Fold in chocolate chips. Chill dough 30 minutes (or up to 72 hours for best flavor).',
      'Preheat oven to 175°C/350°F. Line baking sheets with parchment.',
      'Scoop golf ball-sized portions, spaced 5cm apart. Sprinkle with flaky salt.',
      'Bake 11–13 minutes until edges are golden but centers look underdone.',
      'Cool on pan 5 minutes before transferring — they continue cooking.'
    ],
    prepTime: 20,
    cookTime: 13,
    servings: 24,
    difficulty: 'easy',
    category: 'Dessert',
    tags: ['cookies', 'chocolate', 'dessert', 'baking', 'sweet'],
    imageUrl: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600',
    isFavorite: true,
    createdAt: 1700864000000
  }
];

// ─── localStorage Helpers ─────────────────────────────────────────────────────

export const getRecipes = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const saveRecipes = (recipes) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
};

export const addRecipe = (recipe, recipes) => {
  const updated = [...recipes, recipe];
  saveRecipes(updated);
  return updated;
};

export const updateRecipe = (id, updates, recipes) => {
  const updated = recipes.map(r => r.id === id ? { ...r, ...updates } : r);
  saveRecipes(updated);
  return updated;
};

export const deleteRecipe = (id, recipes) => {
  const updated = recipes.filter(r => r.id !== id);
  saveRecipes(updated);
  return updated;
};
