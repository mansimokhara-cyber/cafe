/**
 * ============================================
 * BLOOM CAFÉ - Menu Data
 * Complete menu items with nutrition information
 * ============================================
 */

const MENU_DATA = [
    // ============ BREAKFAST ============
    {
        id: 1,
        name: "Avocado Toast Royale",
        category: "breakfast",
        description: "Smashed avocado on artisan sourdough with poached egg, cherry tomatoes, and microgreens.",
        price: 12.99,
        calories: 320,
        protein: 14,
        carbs: 28,
        fat: 18,
        image: "images/hero-food.png",
        tags: ["healthy", "veg"],
        isHealthy: true,
        isFeatured: true
    },
    {
        id: 2,
        name: "Protein Power Pancakes",
        category: "breakfast",
        description: "Fluffy whey-protein pancakes topped with fresh blueberries, banana slices, and maple drizzle.",
        price: 11.49,
        calories: 380,
        protein: 28,
        carbs: 42,
        fat: 10,
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=400&fit=crop",
        tags: ["high-protein"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 3,
        name: "Acai Sunrise Bowl",
        category: "breakfast",
        description: "Vibrant acai blend topped with granola, fresh fruits, chia seeds, coconut flakes, and honey.",
        price: 13.99,
        calories: 290,
        protein: 8,
        carbs: 45,
        fat: 9,
        image: "images/smoothie-bowl.png",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: true
    },
    {
        id: 4,
        name: "Classic Eggs Benedict",
        category: "breakfast",
        description: "Poached eggs on toasted English muffin with smoked ham and rich hollandaise sauce.",
        price: 14.49,
        calories: 480,
        protein: 24,
        carbs: 30,
        fat: 28,
        image: "https://images.unsplash.com/photo-1608039829572-eb6850ae0cbc?w=600&h=400&fit=crop",
        tags: [],
        isHealthy: false,
        isFeatured: false
    },
    {
        id: 5,
        name: "Overnight Oats Jar",
        category: "breakfast",
        description: "Creamy oats soaked overnight with almond milk, chia seeds, topped with seasonal berries.",
        price: 8.99,
        calories: 260,
        protein: 10,
        carbs: 38,
        fat: 8,
        image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan", "low-carb"],
        isHealthy: true,
        isFeatured: false
    },

    // ============ HEALTHY MEALS ============
    {
        id: 6,
        name: "Grilled Chicken & Quinoa Bowl",
        category: "healthy",
        description: "Herb-marinated grilled chicken breast with fluffy quinoa, roasted veggies, and tahini drizzle.",
        price: 15.99,
        calories: 420,
        protein: 38,
        carbs: 35,
        fat: 14,
        image: "images/grilled-chicken.png",
        tags: ["healthy", "high-protein", "low-carb"],
        isHealthy: true,
        isFeatured: true
    },
    {
        id: 7,
        name: "Mediterranean Buddha Bowl",
        category: "healthy",
        description: "Brown rice, falafel, hummus, cucumbers, tomatoes, olives, and lemon-herb dressing.",
        price: 14.49,
        calories: 380,
        protein: 15,
        carbs: 48,
        fat: 16,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 8,
        name: "Salmon Poke Bowl",
        category: "healthy",
        description: "Fresh sushi-grade salmon, sushi rice, edamame, seaweed, mango, and ponzu sauce.",
        price: 17.99,
        calories: 450,
        protein: 32,
        carbs: 40,
        fat: 18,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop",
        tags: ["healthy", "high-protein"],
        isHealthy: true,
        isFeatured: true
    },
    {
        id: 9,
        name: "Kale Caesar Salad",
        category: "healthy",
        description: "Crispy kale and romaine with parmesan crisps, croutons, and creamy Caesar dressing.",
        price: 12.99,
        calories: 280,
        protein: 12,
        carbs: 18,
        fat: 20,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop",
        tags: ["healthy", "low-carb", "veg"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 10,
        name: "Teriyaki Tofu Stir-Fry",
        category: "healthy",
        description: "Crispy tofu with stir-fried broccoli, bell peppers, snap peas in a teriyaki glaze over brown rice.",
        price: 13.49,
        calories: 360,
        protein: 20,
        carbs: 42,
        fat: 12,
        image: "https://images.unsplash.com/photo-1543339308-d595e5f5d7e4?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan", "high-protein"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 11,
        name: "Grilled Steak & Sweet Potato",
        category: "healthy",
        description: "Grass-fed sirloin steak with roasted sweet potato, sautéed spinach, and chimichurri sauce.",
        price: 19.99,
        calories: 520,
        protein: 42,
        carbs: 30,
        fat: 24,
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=600&h=400&fit=crop",
        tags: ["high-protein", "low-carb"],
        isHealthy: false,
        isFeatured: false
    },

    // ============ SNACKS ============
    {
        id: 12,
        name: "Hummus & Veggie Platter",
        category: "snacks",
        description: "Creamy house-made hummus with colorful veggie sticks, olives, and warm pita bread.",
        price: 9.99,
        calories: 240,
        protein: 8,
        carbs: 30,
        fat: 12,
        image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 13,
        name: "Avocado Spring Rolls",
        category: "snacks",
        description: "Fresh rice paper rolls with avocado, mango, cucumber, and sweet chili dipping sauce.",
        price: 10.49,
        calories: 220,
        protein: 5,
        carbs: 28,
        fat: 10,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 14,
        name: "Protein Energy Balls",
        category: "snacks",
        description: "Handmade oat balls with peanut butter, dark chocolate chips, honey, and flaxseeds (6 pcs).",
        price: 7.49,
        calories: 180,
        protein: 12,
        carbs: 20,
        fat: 8,
        image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=600&h=400&fit=crop",
        tags: ["healthy", "high-protein"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 15,
        name: "Sweet Potato Fries",
        category: "snacks",
        description: "Crispy baked sweet potato fries seasoned with smoked paprika, served with garlic aioli.",
        price: 8.49,
        calories: 310,
        protein: 4,
        carbs: 45,
        fat: 14,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
        tags: ["vegan"],
        isHealthy: false,
        isFeatured: false
    },
    {
        id: 16,
        name: "Greek Yogurt Parfait",
        category: "snacks",
        description: "Layers of creamy Greek yogurt, house granola, fresh berries, and a drizzle of raw honey.",
        price: 8.99,
        calories: 230,
        protein: 16,
        carbs: 30,
        fat: 6,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop",
        tags: ["healthy", "high-protein", "veg"],
        isHealthy: true,
        isFeatured: false
    },

    // ============ DRINKS ============
    {
        id: 17,
        name: "Matcha Oat Latte",
        category: "drinks",
        description: "Ceremonial-grade matcha whisked with steamed oat milk and a touch of vanilla.",
        price: 6.49,
        calories: 120,
        protein: 3,
        carbs: 18,
        fat: 4,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 18,
        name: "Green Detox Smoothie",
        category: "drinks",
        description: "Spinach, kale, banana, pineapple, ginger, and coconut water blended to perfection.",
        price: 7.99,
        calories: 160,
        protein: 5,
        carbs: 32,
        fat: 2,
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: true
    },
    {
        id: 19,
        name: "Berry Protein Shake",
        category: "drinks",
        description: "Mixed berries, whey protein, almond butter, almond milk, and a scoop of honey.",
        price: 8.99,
        calories: 280,
        protein: 25,
        carbs: 28,
        fat: 8,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&h=400&fit=crop",
        tags: ["healthy", "high-protein"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 20,
        name: "Cold Brew Coffee",
        category: "drinks",
        description: "Slow-steeped cold brew served over ice with your choice of regular or oat milk.",
        price: 5.49,
        calories: 80,
        protein: 1,
        carbs: 8,
        fat: 4,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop",
        tags: ["vegan"],
        isHealthy: false,
        isFeatured: false
    },
    {
        id: 21,
        name: "Golden Turmeric Latte",
        category: "drinks",
        description: "Warming turmeric, ginger, cinnamon, and black pepper with frothed oat milk.",
        price: 6.99,
        calories: 110,
        protein: 3,
        carbs: 16,
        fat: 4,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: false
    },
    {
        id: 22,
        name: "Fresh Watermelon Juice",
        category: "drinks",
        description: "Freshly pressed watermelon with a hint of lime and mint — pure hydration bliss.",
        price: 5.99,
        calories: 90,
        protein: 1,
        carbs: 22,
        fat: 0,
        image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=600&h=400&fit=crop",
        tags: ["healthy", "vegan"],
        isHealthy: true,
        isFeatured: false
    }
];

/**
 * Category display names and icons
 */
const CATEGORIES = {
    all: { label: "All Items", icon: "grid-2x2" },
    breakfast: { label: "Breakfast", icon: "sunrise" },
    healthy: { label: "Healthy Meals", icon: "salad" },
    snacks: { label: "Snacks", icon: "cookie" },
    drinks: { label: "Drinks", icon: "cup-soda" }
};

/**
 * Tag display configuration
 */
const TAG_CONFIG = {
    healthy: { label: "Healthy Choice", class: "healthy" },
    vegan: { label: "Vegan", class: "vegan" },
    veg: { label: "Vegetarian", class: "vegan" },
    "high-protein": { label: "High Protein", class: "high-protein" },
    "low-carb": { label: "Low Carb", class: "low-carb" }
};
