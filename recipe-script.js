// ===== RECIPE DATABASE =====
const recipes = [
    {
        id: 1,
        name: "Spaghetti Carbonara",
        emoji: "🍝",
        category: "Lunch",
        difficulty: "Easy",
        time: 25,
        servings: 4,
        rating: 4.8,
        ratingCount: 245,
        description: "Creamy Italian pasta with eggs and bacon",
        ingredients: [
            "400g Spaghetti",
            "200g Bacon or Pancetta",
            "4 Eggs",
            "100g Parmesan Cheese",
            "Salt & Black Pepper",
            "Garlic (optional)"
        ],
        steps: [
            "Boil water in a large pot and add salt",
            "Cook spaghetti until al dente (9-10 minutes)",
            "While pasta cooks, fry bacon until crispy",
            "Beat eggs with grated parmesan cheese",
            "Drain pasta, reserve 1 cup pasta water",
            "Mix hot pasta with bacon in a pan",
            "Remove from heat and add egg mixture",
            "Toss quickly, add pasta water if needed",
            "Season with salt and pepper, serve"
        ],
        tips: "The residual heat cooks the eggs. Don't overcook or you'll get scrambled eggs instead of a creamy sauce!"
    },
    {
        id: 2,
        name: "Masala Dosa",
        emoji: "🥘",
        category: "Breakfast",
        difficulty: "Medium",
        time: 45,
        servings: 4,
        rating: 4.9,
        ratingCount: 320,
        description: "South Indian crispy crepe with spiced potato filling",
        ingredients: [
            "2 cups Rice flour",
            "1 cup Urad dal flour",
            "4 Potatoes",
            "2 Onions",
            "4-5 Green Chillies",
            "Mustard Seeds",
            "Curry Leaves",
            "Salt & Oil"
        ],
        steps: [
            "Mix rice and urad flour with water for batter",
            "Let batter ferment for 8 hours",
            "Boil and mash potatoes with mustard seeds",
            "Add fried onions and green chillies",
            "Heat a non-stick pan (tawa)",
            "Pour batter and spread into thin circle",
            "Add ghee on sides and cook until golden",
            "Place potato mixture in center and fold",
            "Serve with sambar and coconut chutney"
        ],
        tips: "Best served immediately while hot and crispy. A perfect Sunday breakfast!"
    },
    {
        id: 3,
        name: "Chocolate Chip Cookies",
        emoji: "🍪",
        category: "Dessert",
        difficulty: "Easy",
        time: 20,
        servings: 24,
        rating: 4.7,
        ratingCount: 512,
        description: "Soft and chewy cookies loaded with chocolate",
        ingredients: [
            "225g Butter (softened)",
            "200g Brown Sugar",
            "100g White Sugar",
            "2 Eggs",
            "2 tsp Vanilla Extract",
            "225g All-purpose Flour",
            "1 tsp Baking Soda",
            "300g Chocolate Chips",
            "1/2 tsp Salt"
        ],
        steps: [
            "Preheat oven to 375°F (190°C)",
            "Cream together butter and both sugars",
            "Beat in eggs and vanilla extract",
            "Mix flour, baking soda, and salt",
            "Gradually blend dry mixture into butter",
            "Stir in chocolate chips",
            "Drop tablespoons onto ungreased sheets",
            "Bake for 9-12 minutes until golden",
            "Cool on sheets for 2 minutes"
        ],
        tips: "Don't overbake! Remove when edges are golden but centers look underdone."
    },
    {
        id: 4,
        name: "Paneer Tikka Masala",
        emoji: "🍛",
        category: "Dinner",
        difficulty: "Medium",
        time: 40,
        servings: 4,
        rating: 4.9,
        ratingCount: 445,
        description: "Creamy tomato curry with marinated paneer cheese",
        ingredients: [
            "400g Paneer Cheese",
            "1 cup Yogurt",
            "2 Onions",
            "400ml Tomato Puree",
            "200ml Cream",
            "4-5 Garlic Cloves",
            "1 inch Ginger",
            "2-3 Green Chillies",
            "Oil, Salt, Garam Masala"
        ],
        steps: [
            "Cut paneer into cubes and marinate",
            "Heat oil and cook paneer until golden",
            "Sauté minced garlic and ginger",
            "Add finely chopped onions until soft",
            "Add tomato puree and cook 10 minutes",
            "Add spices: garam masala, chili powder",
            "Pour in cream and stir well",
            "Add cooked paneer pieces",
            "Simmer 15 minutes on low heat",
            "Garnish with fresh coriander"
        ],
        tips: "Use fresh paneer or store-bought. Adjust spice level to your taste preference."
    },
    {
        id: 5,
        name: "Caesar Salad",
        emoji: "🥗",
        category: "Lunch",
        difficulty: "Easy",
        time: 15,
        servings: 2,
        rating: 4.6,
        ratingCount: 198,
        description: "Crispy romaine with parmesan and creamy dressing",
        ingredients: [
            "1 Romaine Lettuce",
            "100g Parmesan Cheese",
            "100ml Mayonnaise",
            "2 tbsp Lemon Juice",
            "3 Garlic Cloves",
            "1 tsp Worcestershire Sauce",
            "Salt & Pepper",
            "Croutons (optional)"
        ],
        steps: [
            "Wash and dry romaine lettuce",
            "Cut into bite-sized pieces",
            "Make dressing: mix mayo and lemon juice",
            "Add minced garlic and Worcestershire",
            "Season with salt and pepper",
            "Toss lettuce with dressing",
            "Top with shaved parmesan cheese",
            "Add croutons if desired",
            "Serve immediately"
        ],
        tips: "Chill the lettuce before serving for extra crispness and freshness."
    },
    {
        id: 6,
        name: "Margherita Pizza",
        emoji: "🍕",
        category: "Lunch",
        difficulty: "Medium",
        time: 30,
        servings: 4,
        rating: 4.8,
        ratingCount: 356,
        description: "Classic Italian pizza with fresh mozzarella",
        ingredients: [
            "400g Pizza Dough",
            "200ml Tomato Sauce",
            "250g Fresh Mozzarella",
            "Fresh Basil Leaves",
            "Olive Oil",
            "Salt & Garlic",
            "Black Pepper"
        ],
        steps: [
            "Preheat oven to 250°C (480°F)",
            "Roll out dough on floured surface",
            "Transfer to pizza pan",
            "Spread tomato sauce evenly",
            "Tear mozzarella and distribute",
            "Drizzle with olive oil",
            "Sprinkle salt and black pepper",
            "Bake 12-15 minutes until golden",
            "Add fresh basil before serving"
        ],
        tips: "Use room temperature mozzarella for best texture. Don't overcrowd toppings!"
    },
    {
        id: 7,
        name: "Biryani",
        emoji: "🍚",
        category: "Dinner",
        difficulty: "Hard",
        time: 60,
        servings: 6,
        rating: 4.9,
        ratingCount: 567,
        description: "Fragrant basmati rice with aromatic spices",
        ingredients: [
            "500g Basmati Rice",
            "500g Chicken/Mutton",
            "4 Onions",
            "200ml Yogurt",
            "4-5 Green Chillies",
            "Garlic-Ginger Paste",
            "Bay Leaves",
            "Cinnamon, Cloves, Cardamom",
            "Saffron, Ghee, Salt"
        ],
        steps: [
            "Soak rice in water for 30 minutes",
            "Marinate meat in yogurt for 1 hour",
            "Layer meat in heavy-bottomed pot",
            "Boil water with whole spices",
            "Add soaked rice to boiling water",
            "Cook rice until 70% done, drain",
            "Layer rice over marinated meat",
            "Infuse saffron in warm milk",
            "Pour saffron milk over rice",
            "Cover with foil and tight-fitting lid",
            "Cook high heat 2 min, low heat 45 min",
            "Rest 5 minutes before serving"
        ],
        tips: "Use quality aged basmati rice. Dum pukht (sealing) is the key to perfect biryani!"
    },
    {
        id: 8,
        name: "Smoothie Bowl",
        emoji: "🥣",
        category: "Breakfast",
        difficulty: "Easy",
        time: 10,
        servings: 1,
        rating: 4.7,
        ratingCount: 289,
        description: "Creamy yogurt base topped with granola",
        ingredients: [
            "1 cup Greek Yogurt",
            "1 cup Mixed Berries (frozen)",
            "1/2 Banana",
            "1/2 cup Milk",
            "2 tbsp Granola",
            "1 tbsp Honey",
            "Coconut Flakes",
            "Fresh Berries"
        ],
        steps: [
            "Add yogurt and frozen berries to blender",
            "Pour in milk",
            "Blend until smooth and creamy",
            "Pour smoothie into a bowl",
            "Top with granola",
            "Add fresh berries on top",
            "Sprinkle coconut flakes",
            "Drizzle with honey",
            "Serve immediately with a spoon"
        ],
        tips: "Use frozen berries for thicker consistency. Customize toppings to your preference!"
    },
    {
        id: 9,
        name: "Garlic Bread",
        emoji: "🥖",
        category: "Snacks",
        difficulty: "Easy",
        time: 12,
        servings: 4,
        rating: 4.6,
        ratingCount: 167,
        description: "Crispy bread with butter and roasted garlic",
        ingredients: [
            "1 Baguette",
            "100g Butter (softened)",
            "6-8 Garlic Cloves",
            "Fresh Parsley (chopped)",
            "Salt & Black Pepper",
            "Parmesan Cheese (optional)"
        ],
        steps: [
            "Preheat oven to 200°C (400°F)",
            "Mince garlic cloves finely",
            "Mix butter with minced garlic",
            "Add parsley, salt, and pepper",
            "Slice bread lengthwise",
            "Spread garlic butter on both halves",
            "Sprinkle parmesan cheese",
            "Wrap in foil and bake 10-12 min",
            "Unwrap and serve hot"
        ],
        tips: "Don't let garlic brown. Serve immediately while warm and crispy!"
    },
    {
        id: 10,
        name: "Iced Coffee",
        emoji: "☕",
        category: "Beverages",
        difficulty: "Easy",
        time: 5,
        servings: 1,
        rating: 4.8,
        ratingCount: 423,
        description: "Refreshing cold coffee with milk and ice",
        ingredients: [
            "2 Shots Espresso",
            "1/2 cup Milk",
            "1/2 cup Ice",
            "1 tbsp Sugar (optional)",
            "Whipped Cream (optional)",
            "Cinnamon (optional)"
        ],
        steps: [
            "Brew strong espresso or hot coffee",
            "Let coffee cool to room temperature",
            "Fill glass with ice cubes",
            "Pour cooled coffee over ice",
            "Add milk according to preference",
            "Stir well",
            "Add sugar if desired",
            "Top with whipped cream",
            "Sprinkle cinnamon on top",
            "Serve with a straw"
        ],
        tips: "Make coffee ice cubes to avoid dilution as regular ice melts quickly!"
    }
];

// ===== STATE VARIABLES =====
let allRecipes = [...recipes];
let filteredRecipes = [...recipes];
let currentView = 'all';
let favorites = JSON.parse(localStorage.getItem('recipe_favorites')) || [];
let darkMode = localStorage.getItem('dark_mode') === 'true';

// ===== DOM ELEMENTS =====
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const recipesContainer = document.getElementById('recipesContainer');
const themeToggle = document.getElementById('themeToggle');
const favoritesBtn = document.getElementById('favoritesBtn');
const categoryFilter = document.getElementById('categoryFilter');
const difficultyFilter = document.getElementById('difficultyFilter');
const timeFilter = document.getElementById('timeFilter');
const sortFilter = document.getElementById('sortFilter');
const recipeModal = document.getElementById('recipeModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const printBtn = document.getElementById('printBtn');
const favoriteModalBtn = document.getElementById('favoriteModalBtn');
const resultsCount = document.getElementById('resultsCount');
const toast = document.getElementById('toast');

// ===== INITIALIZATION =====
function init() {
    loadTheme();
    setupEventListeners();
    displayRecipes(allRecipes);
    setupTabButtons();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    searchBtn.addEventListener('click', searchRecipes);
    clearBtn.addEventListener('click', clearSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchRecipes();
    });

    themeToggle.addEventListener('click', toggleDarkMode);
    favoritesBtn.addEventListener('click', showFavorites);
    closeModalBtn.addEventListener('click', closeModal);
    printBtn.addEventListener('click', printRecipe);
    favoriteModalBtn.addEventListener('click', toggleFavoriteFromModal);

    categoryFilter.addEventListener('change', applyAllFilters);
    difficultyFilter.addEventListener('change', applyAllFilters);
    timeFilter.addEventListener('change', applyAllFilters);
    sortFilter.addEventListener('change', applyAllFilters);

    // Close modal when clicking outside
    recipeModal.addEventListener('click', (e) => {
        if (e.target === recipeModal) closeModal();
    });
}

function setupTabButtons() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            tabBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            switchTab(e.target.dataset.tab);
        });
    });
}

// ===== SEARCH FUNCTIONALITY =====
function searchRecipes() {
    const query = searchInput.value.toLowerCase().trim();

    if (!query) {
        clearSearch();
        return;
    }

    filteredRecipes = allRecipes.filter(recipe =>
        recipe.name.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.category.toLowerCase().includes(query) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(query))
    );

    applyAllFilters();
    showToast(`Found ${filteredRecipes.length} recipes matching "${query}"`);
}

function clearSearch() {
    searchInput.value = '';
    filteredRecipes = [...allRecipes];
    categoryFilter.value = '';
    difficultyFilter.value = '';
    timeFilter.value = '';
    sortFilter.value = 'name';
    displayRecipes(allRecipes);
    showToast('Filters cleared');
}

// ===== FILTER FUNCTIONALITY =====
function applyAllFilters() {
    let result = [...filteredRecipes];

    // Apply category filter
    const category = categoryFilter.value;
    if (category) {
        result = result.filter(r => r.category === category);
    }

    // Apply difficulty filter
    const difficulty = difficultyFilter.value;
    if (difficulty) {
        result = result.filter(r => r.difficulty === difficulty);
    }

    // Apply time filter
    const time = timeFilter.value;
    if (time) {
        result = result.filter(r => r.time <= parseInt(time));
    }

    // Apply sorting
    const sort = sortFilter.value;
    if (sort === 'name') {
        result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'time') {
        result.sort((a, b) => a.time - b.time);
    } else if (sort === 'rating') {
        result.sort((a, b) => b.rating - a.rating);
    }

    displayRecipes(result);
}

// ===== TAB FUNCTIONALITY =====
function switchTab(tab) {
    currentView = tab;

    let recipesToShow = allRecipes;

    if (tab === 'favorites') {
        recipesToShow = allRecipes.filter(r => favorites.includes(r.id));
    } else if (tab !== 'all') {
        const categoryMap = {
            'breakfast': 'Breakfast',
            'lunch': 'Lunch',
            'dinner': 'Dinner',
            'dessert': 'Dessert'
        };
        recipesToShow = allRecipes.filter(r => r.category === categoryMap[tab]);
    }

    filteredRecipes = [...recipesToShow];
    applyAllFilters();
}

function showFavorites() {
    const tabBtn = document.querySelector('[data-tab="favorites"]');
    tabBtn.click();
}

// ===== DISPLAY RECIPES =====
function displayRecipes(recipes) {
    if (recipes.length === 0) {
        recipesContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h2>No Recipes Found</h2>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        resultsCount.textContent = 'No recipes found';
        return;
    }

    resultsCount.textContent = `Showing ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''}`;

    recipesContainer.innerHTML = recipes.map(recipe => `
        <div class="recipe-card">
            <div class="recipe-image">
                ${recipe.emoji}
                <button class="favorite-icon ${favorites.includes(recipe.id) ? 'active' : ''}"
                        onclick="event.stopPropagation(); toggleFavorite(${recipe.id})"
                        title="Add to favorites">
                    ${favorites.includes(recipe.id) ? '❤️' : '🤍'}
                </button>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${escapeHtml(recipe.name)}</h3>
                <div class="recipe-meta">
                    <span class="meta-badge">⏱️ ${recipe.time} min</span>
                    <span class="meta-badge">👥 ${recipe.servings}</span>
                    <span class="meta-badge difficulty-${recipe.difficulty.toLowerCase()}">
                        📊 ${recipe.difficulty}
                    </span>
                </div>
                <p class="recipe-description">${escapeHtml(recipe.description)}</p>
                <div class="recipe-rating">
                    <div class="stars">${generateStars(recipe.rating)}</div>
                    <span class="rating-text">(${recipe.ratingCount})</span>
                </div>
                <button class="recipe-card-btn" onclick="openRecipeDetail(${recipe.id})">
                    View Recipe →
                </button>
            </div>
        </div>
    `).join('');
}

// ===== MODAL FUNCTIONS =====
function openRecipeDetail(id) {
    const recipe = allRecipes.find(r => r.id === id);
    if (!recipe) return;

    // Set modal content
    document.getElementById('modalTitle').textContent = recipe.name;
    document.getElementById('recipeEmoji').textContent = recipe.emoji;
    document.getElementById('modalTime').textContent = `${recipe.time} minutes`;
    document.getElementById('modalServings').textContent = `${recipe.servings} people`;
    document.getElementById('modalDifficulty').textContent = recipe.difficulty;
    document.getElementById('modalRating').textContent = `${recipe.rating} ⭐ (${recipe.ratingCount} reviews)`;

    // Ingredients
    const ingredientsList = document.getElementById('modalIngredients');
    ingredientsList.innerHTML = recipe.ingredients.map((ingredient, idx) => `
        <li class="ingredient-item" onclick="this.classList.toggle('checked')">
            <input type="checkbox" id="ing-${id}-${idx}">
            <label for="ing-${id}-${idx}" style="flex: 1; margin: 0; cursor: pointer;">
                ${escapeHtml(ingredient)}
            </label>
        </li>
    `).join('');

    // Steps
    const stepsList = document.getElementById('modalSteps');
    stepsList.innerHTML = recipe.steps.map((step, idx) => `
        <li class="step-item">
            <span class="step-number">Step ${idx + 1}:</span>
            ${escapeHtml(step)}
        </li>
    `).join('');

    // Tips
    document.getElementById('modalTips').innerHTML = `
        <strong>💡 Chef's Tip:</strong> ${escapeHtml(recipe.tips)}
    `;

    // Update favorite button
    const isCurrentFavorite = favorites.includes(recipe.id);
    favoriteModalBtn.classList.toggle('active', isCurrentFavorite);
    favoriteModalBtn.textContent = isCurrentFavorite ? '❤️ Saved' : '🤍 Save';
    favoriteModalBtn.dataset.currentRecipeId = id;

    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    recipeModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ===== FAVORITES FUNCTIONALITY =====
function toggleFavorite(id) {
    const index = favorites.indexOf(id);

    if (index > -1) {
        favorites.splice(index, 1);
        showToast('Removed from favorites');
    } else {
        favorites.push(id);
        showToast('Added to favorites ❤️');
    }

    localStorage.setItem('recipe_favorites', JSON.stringify(favorites));
    displayRecipes(filteredRecipes);
}

function toggleFavoriteFromModal() {
    const recipeId = parseInt(favoriteModalBtn.dataset.currentRecipeId);
    toggleFavorite(recipeId);

    const isCurrentFavorite = favorites.includes(recipeId);
    favoriteModalBtn.classList.toggle('active', isCurrentFavorite);
    favoriteModalBtn.textContent = isCurrentFavorite ? '❤️ Saved' : '🤍 Save';
}

// ===== PRINT FUNCTIONALITY =====
function printRecipe() {
    const recipeId = parseInt(favoriteModalBtn.dataset.currentRecipeId);
    const recipe = allRecipes.find(r => r.id === recipeId);
    if (!recipe) return;

    const printContent = `
        <h2>${recipe.name} ${recipe.emoji}</h2>
        <p><strong>Category:</strong> ${recipe.category}</p>
        <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
        <p><strong>Time:</strong> ${recipe.time} minutes</p>
        <p><strong>Servings:</strong> ${recipe.servings}</p>
        <p><strong>Rating:</strong> ${recipe.rating} ⭐</p>

        <h3>Ingredients:</h3>
        <ul>
            ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
        </ul>

        <h3>Steps:</h3>
        <ol>
            ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
        </ol>

        <h3>Chef's Tip:</h3>
        <p>${recipe.tips}</p>

        <p style="margin-top: 30px; text-align: center; color: #999; font-size: 12px;">
            Printed from Recipe Finder | ${new Date().toLocaleDateString()}
        </p>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${recipe.name} - Recipe</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h2 { color: #ff6b6b; }
                h3 { color: #333; margin-top: 20px; }
                ul, ol { margin: 10px 0; padding-left: 20px; }
                li { margin: 8px 0; }
            </style>
        </head>
        <body>${printContent}</body>
        </html>
    `);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 250);

    showToast('Printing recipe...');
}

// ===== UTILITY FUNCTIONS =====
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<span class="star">⭐</span>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<span class="star">⭐</span>';
        } else {
            stars += '<span class="star">☆</span>';
        }
    }
    return stars;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(message) {
    toast.textContent = message;
    toast.style.display = 'block';

    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// ===== DARK MODE =====
function toggleDarkMode() {
    darkMode = !darkMode;
    localStorage.setItem('dark_mode', darkMode);

    if (darkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
        showToast('Dark mode enabled');
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙';
        showToast('Light mode enabled');
    }
}

function loadTheme() {
    if (darkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙';
    }
}

// ===== LOAD ON DOM READY =====
document.addEventListener('DOMContentLoaded', init);
