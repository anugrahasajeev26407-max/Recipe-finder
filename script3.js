// ── RECIPE DATA ──
const recipes = [
  {
    id: 0,
    title: "Creamy Tuscan Pasta",
    category: "dinner",
    emoji: "🍝",
    desc: "Sun-dried tomatoes, spinach & a luxurious garlic cream sauce — a weeknight favourite.",
    time: 25, rating: 4.8, calories: 520,
    tags: ["vegetarian"],
    ingredients: ["300g pasta", "200ml heavy cream", "4 cloves garlic", "100g sun-dried tomatoes", "2 cups spinach", "50g parmesan", "Salt & pepper", "Olive oil"],
    steps: ["Boil pasta until al dente. Reserve ½ cup pasta water.", "Sauté garlic in olive oil for 1 min.", "Add sun-dried tomatoes and cream. Simmer 3 mins.", "Stir in spinach until wilted.", "Toss pasta in sauce, adding pasta water to loosen.", "Top with parmesan and serve."]
  },
  {
    id: 1,
    title: "Avocado Toast & Eggs",
    category: "breakfast",
    emoji: "🥑",
    desc: "Creamy mashed avocado on sourdough with a perfectly poached egg on top.",
    time: 10, rating: 4.6, calories: 310,
    tags: ["vegetarian", "highprotein"],
    ingredients: ["2 slices sourdough", "1 ripe avocado", "2 eggs", "Chilli flakes", "Lemon juice", "Salt & pepper", "Fresh herbs"],
    steps: ["Toast sourdough until golden.", "Mash avocado with lemon juice, salt and pepper.", "Poach eggs in simmering water for 3 mins.", "Spread avocado on toast, top with egg.", "Sprinkle chilli flakes and herbs."]
  },
  {
    id: 2,
    title: "Grilled Chicken Bowl",
    category: "lunch",
    emoji: "🍗",
    desc: "Marinated grilled chicken over brown rice with roasted veggies and tahini drizzle.",
    time: 35, rating: 4.7, calories: 480,
    tags: ["highprotein", "glutenfree"],
    ingredients: ["2 chicken breasts", "1 cup brown rice", "1 zucchini", "1 bell pepper", "3 tbsp tahini", "Lemon juice", "Cumin & paprika", "Olive oil"],
    steps: ["Marinate chicken in cumin, paprika and olive oil for 15 mins.", "Cook brown rice per packet instructions.", "Grill chicken 6 mins each side.", "Roast veggies at 200°C for 20 mins.", "Make tahini sauce: mix tahini, lemon juice, water.", "Assemble bowl and drizzle sauce."]
  },
  {
    id: 3,
    title: "Chocolate Lava Cake",
    category: "dessert",
    emoji: "🍫",
    desc: "Warm dark chocolate cake with a gooey molten centre. Serve with vanilla ice cream.",
    time: 20, rating: 4.9, calories: 390,
    tags: ["vegetarian"],
    ingredients: ["100g dark chocolate", "100g butter", "2 eggs + 2 yolks", "80g sugar", "2 tbsp flour", "Pinch of salt", "Vanilla ice cream to serve"],
    steps: ["Preheat oven to 220°C. Grease 4 ramekins.", "Melt chocolate and butter together.", "Whisk eggs, yolks and sugar until thick.", "Fold chocolate into egg mixture, then flour.", "Pour into ramekins, bake 12 mins.", "Turn out onto plates and serve immediately."]
  },
  {
    id: 4,
    title: "Vegan Buddha Bowl",
    category: "lunch",
    emoji: "🥗",
    desc: "Roasted chickpeas, quinoa, pickled red onion and a zesty tahini dressing.",
    time: 30, rating: 4.5, calories: 420,
    tags: ["vegan", "glutenfree"],
    ingredients: ["1 cup quinoa", "1 can chickpeas", "1 cup kale", "½ red onion", "1 carrot", "Tahini", "Apple cider vinegar", "Cumin"],
    steps: ["Roast chickpeas with cumin at 200°C for 25 mins.", "Cook quinoa in salted water.", "Pickle red onion in vinegar for 10 mins.", "Make dressing: tahini + lemon + water.", "Assemble bowl with all ingredients.", "Drizzle dressing generously."]
  },
  {
    id: 5,
    title: "Banana Pancakes",
    category: "breakfast",
    emoji: "🥞",
    desc: "Fluffy two-ingredient banana pancakes — naturally sweet and gluten-free.",
    time: 15, rating: 4.4, calories: 260,
    tags: ["vegan", "glutenfree"],
    ingredients: ["2 ripe bananas", "2 eggs", "Pinch of cinnamon", "Coconut oil", "Fresh berries to serve", "Maple syrup"],
    steps: ["Mash bananas in a bowl until smooth.", "Beat in eggs and cinnamon.", "Heat coconut oil in pan over medium heat.", "Pour small rounds of batter, cook 2 mins per side.", "Serve with berries and maple syrup."]
  },
  {
    id: 6,
    title: "Beef Tacos",
    category: "dinner",
    emoji: "🌮",
    desc: "Spiced ground beef in warm tortillas with fresh pico de gallo and sour cream.",
    time: 25, rating: 4.7, calories: 560,
    tags: ["highprotein"],
    ingredients: ["400g ground beef", "8 small tortillas", "2 tomatoes", "1 onion", "Jalapeño", "Taco spice mix", "Sour cream", "Cheddar cheese"],
    steps: ["Brown ground beef in a pan over high heat.", "Add taco spice mix and 2 tbsp water. Cook 3 mins.", "Make pico: dice tomatoes, onion, jalapeño.", "Warm tortillas in a dry pan.", "Fill tortillas with beef and toppings.", "Finish with sour cream and cheese."]
  },
  {
    id: 7,
    title: "Mango Smoothie",
    category: "snack",
    emoji: "🥭",
    desc: "Thick and tropical mango smoothie blended with coconut milk and a squeeze of lime.",
    time: 5, rating: 4.3, calories: 180,
    tags: ["vegan", "glutenfree"],
    ingredients: ["2 cups frozen mango", "200ml coconut milk", "Juice of 1 lime", "1 tsp honey", "Ice cubes"],
    steps: ["Add all ingredients to blender.", "Blend on high until smooth.", "Add more coconut milk if too thick.", "Pour into a glass and serve immediately."]
  },
  {
    id: 8,
    title: "Mushroom Risotto",
    category: "dinner",
    emoji: "🍄",
    desc: "Rich and creamy arborio risotto with mixed wild mushrooms and fresh thyme.",
    time: 45, rating: 4.8, calories: 490,
    tags: ["vegetarian", "glutenfree"],
    ingredients: ["300g arborio rice", "400g mixed mushrooms", "1L vegetable stock", "1 onion", "3 cloves garlic", "100ml white wine", "50g parmesan", "Fresh thyme"],
    steps: ["Sauté onion and garlic in butter until soft.", "Add mushrooms, cook until golden.", "Add rice, toast 2 mins, then add wine.", "Add stock one ladle at a time, stirring constantly.", "Continue 20–25 mins until rice is creamy.", "Finish with parmesan and fresh thyme."]
  },
  {
    id: 9,
    title: "Greek Salad",
    category: "lunch",
    emoji: "🫒",
    desc: "Classic Greek salad with feta, kalamata olives, cucumber and a herby oregano dressing.",
    time: 10, rating: 4.5, calories: 220,
    tags: ["vegetarian", "glutenfree"],
    ingredients: ["200g feta cheese", "1 cucumber", "2 tomatoes", "½ red onion", "Kalamata olives", "Dried oregano", "Olive oil", "Red wine vinegar"],
    steps: ["Chop cucumber, tomatoes and red onion.", "Toss with olives in a bowl.", "Crumble feta on top (don't mix in).", "Drizzle olive oil and vinegar.", "Sprinkle oregano generously.", "Serve immediately with crusty bread."]
  },
  {
    id: 10,
    title: "Protein Energy Balls",
    category: "snack",
    emoji: "⚡",
    desc: "No-bake oat and peanut butter energy balls with dark chocolate chips.",
    time: 10, rating: 4.6, calories: 150,
    tags: ["vegetarian", "highprotein"],
    ingredients: ["1 cup rolled oats", "½ cup peanut butter", "3 tbsp honey", "¼ cup dark chocolate chips", "2 tbsp chia seeds", "1 tsp vanilla"],
    steps: ["Mix all ingredients in a bowl until combined.", "Refrigerate dough 30 mins to firm up.", "Roll into golf-ball-sized balls.", "Store in fridge up to 1 week."]
  },
  {
    id: 11,
    title: "Tiramisu",
    category: "dessert",
    emoji: "☕",
    desc: "Classic Italian tiramisu with mascarpone cream, espresso-soaked ladyfingers and cocoa dust.",
    time: 30, rating: 4.9, calories: 440,
    tags: ["vegetarian"],
    ingredients: ["300g mascarpone", "3 eggs separated", "80g sugar", "200ml espresso", "Ladyfinger biscuits", "Cocoa powder", "2 tbsp Marsala wine"],
    steps: ["Beat egg yolks with sugar until pale.", "Fold in mascarpone until smooth.", "Whip egg whites to stiff peaks, fold in.", "Dip ladyfingers in espresso + Marsala.", "Layer biscuits then cream in dish.", "Refrigerate 4 hrs, dust with cocoa before serving."]
  }
];

// ── STATE ──
let activeCategory = "all";
let activeDiets    = [];
let maxTime        = 120;
let searchQuery    = "";
let sortBy         = "default";

// ── DOM ──
const recipeGrid  = document.getElementById('recipeGrid');
const emptyState  = document.getElementById('emptyState');
const resultCount = document.getElementById('resultCount');
const searchInput = document.getElementById('searchInput');
const clearBtn    = document.getElementById('clearBtn');
const timeSlider  = document.getElementById('timeSlider');
const timeLabel   = document.getElementById('timeLabel');
const sortSelect  = document.getElementById('sortSelect');

// ── FILTER & RENDER ──
function getFiltered() {
  let list = [...recipes];

  if (activeCategory !== "all") list = list.filter(r => r.category === activeCategory);
  if (activeDiets.length)       list = list.filter(r => activeDiets.every(d => r.tags.includes(d)));
  if (maxTime < 120)            list = list.filter(r => r.time <= maxTime);
  if (searchQuery)              list = list.filter(r =>
    r.title.toLowerCase().includes(searchQuery) ||
    r.ingredients.some(i => i.toLowerCase().includes(searchQuery))
  );

  if (sortBy === "time")     list.sort((a, b) => a.time - b.time);
  if (sortBy === "rating")   list.sort((a, b) => b.rating - a.rating);
  if (sortBy === "calories") list.sort((a, b) => a.calories - b.calories);

  return list;
}

function renderGrid() {
  const list = getFiltered();
  recipeGrid.innerHTML = '';
  resultCount.textContent = `${list.length} recipe${list.length !== 1 ? 's' : ''}`;

  if (!list.length) {
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  list.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-thumb">${recipe.emoji}</div>
      <div class="card-body">
        <div class="card-category">${recipe.category}</div>
        <div class="card-title">${recipe.title}</div>
        <div class="card-tags">
          ${recipe.tags.map(t => `<span class="badge ${t}">${tagLabel(t)}</span>`).join('')}
        </div>
        <div class="card-meta">
          <span>⏱ ${recipe.time} min</span>
          <span>⭐ ${recipe.rating}</span>
          <span>🔥 ${recipe.calories} cal</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(recipe.id));
    recipeGrid.appendChild(card);
  });
}

function tagLabel(t) {
  return { vegan:"Vegan", vegetarian:"Vegetarian", glutenfree:"GF", highprotein:"High Protein" }[t] || t;
}

// ── MODAL ──
function openModal(id) {
  const r = recipes[id];
  document.getElementById('modalEmoji').textContent    = r.emoji;
  document.getElementById('modalTitle').textContent    = r.title;
  document.getElementById('modalDesc').textContent     = r.desc;
  document.getElementById('modalTags').innerHTML       = r.tags.map(t => `<span class="badge ${t}">${tagLabel(t)}</span>`).join('');
  document.getElementById('modalMeta').innerHTML = `
    <div><strong>${r.time}</strong><span>Minutes</span></div>
    <div><strong>${r.rating}★</strong><span>Rating</span></div>
    <div><strong>${r.calories}</strong><span>Calories</span></div>
    <div><strong>${r.ingredients.length}</strong><span>Ingredients</span></div>
  `;
  document.getElementById('modalIngredients').innerHTML = r.ingredients.map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalSteps').innerHTML       = r.steps.map(s => `<li>${s}</li>`).join('');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal with Escape key
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── EVENT LISTENERS ──

// Category nav
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    activeCategory = item.dataset.filter;
    renderGrid();
  });
});

// Diet checkboxes
document.querySelectorAll('.chip-check input').forEach(cb => {
  cb.addEventListener('change', () => {
    activeDiets = [...document.querySelectorAll('.chip-check input:checked')].map(c => c.value);
    renderGrid();
  });
});

// Time slider
timeSlider.addEventListener('input', () => {
  maxTime = parseInt(timeSlider.value);
  timeLabel.textContent = maxTime === 120 ? 'Any time' : `≤ ${maxTime} min`;
  renderGrid();
});

// Search
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.toLowerCase().trim();
  renderGrid();
});

clearBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  renderGrid();
});

// Sort
sortSelect.addEventListener('change', () => {
  sortBy = sortSelect.value;
  renderGrid();
});

// ── RESET ALL ──
function resetAll() {
  activeCategory = "all";
  activeDiets    = [];
  maxTime        = 120;
  searchQuery    = "";
  sortBy         = "default";
  searchInput.value  = '';
  timeSlider.value   = 120;
  timeLabel.textContent = 'Any time';
  sortSelect.value   = 'default';
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector('.nav-item[data-filter="all"]').classList.add('active');
  document.querySelectorAll('.chip-check input').forEach(c => c.checked = false);
  renderGrid();
}

// ── INIT ──
renderGrid();
