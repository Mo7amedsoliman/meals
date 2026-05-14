var meals = [
  {
    name: "Chicken Tikka Masala",
    imegUrl:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    category: "Asian",
    level: "Intermediate",
    ratingsAverage: 4.9,
    retingsQuntity: 478,
    prepTime: 20,
    cookingTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in yogurt and spices",
      "Cook chicken until browned",
      "Saute onion, garlic and ginger",
      "Add tomatoes and simmer",
      "Add cream and chicken, cook well",
    ],
    nutritionFacts: {
      calories: 450,
      protein: 38,
      fat: 22,
      carb: 24,
      faber: 7,
      sodium: 4,
    },
    tips: ["Serve with rice", "Use fresh spices"],
  },

  {
    name: "Beef Burger",
    imegUrl:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800",
    description: "Juicy grilled beef burger with cheese and veggies",
    category: "American",
    level: "Easy",
    ratingsAverage: 4.7,
    retingsQuntity: 320,
    prepTime: 15,
    cookingTime: 10,
    servings: 2,
    ingredients: [
      "400g ground beef",
      "Burger buns",
      "Cheese slices",
      "Lettuce",
      "Tomato",
      "Onion",
    ],
    instructions: [
      "Shape beef into patties",
      "Grill patties",
      "Toast buns",
      "Assemble burger",
    ],
    nutritionFacts: {
      calories: 520,
      protein: 30,
      fat: 28,
      carb: 35,
      faber: 3,
      sodium: 5,
    },
    tips: ["Don't overcook beef", "Use fresh buns"],
  },

  {
    name: "Spaghetti Bolognese",
    imegUrl:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800",
    description: "Classic Italian pasta with rich meat sauce",
    category: "Italian",
    level: "Easy",
    ratingsAverage: 4.8,
    retingsQuntity: 500,
    prepTime: 15,
    cookingTime: 25,
    servings: 4,
    ingredients: [
      "Spaghetti",
      "Ground beef",
      "Tomato sauce",
      "Garlic",
      "Onion",
    ],
    instructions: ["Cook pasta", "Cook beef", "Add sauce", "Mix and serve"],
    nutritionFacts: {
      calories: 400,
      protein: 25,
      fat: 15,
      carb: 45,
      faber: 6,
      sodium: 3,
    },
    tips: ["Add parmesan", "Use fresh herbs"],
  },

  {
    name: "Grilled Chicken Salad",
    imegUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800",
    description: "Healthy salad with grilled chicken and fresh veggies",
    category: "Healthy",
    level: "Easy",
    ratingsAverage: 4.6,
    retingsQuntity: 210,
    prepTime: 10,
    cookingTime: 15,
    servings: 2,
    ingredients: [
      "Chicken breast",
      "Lettuce",
      "Cucumber",
      "Tomato",
      "Olive oil",
    ],
    instructions: [
      "Grill chicken",
      "Chop vegetables",
      "Mix together",
      "Add dressing",
    ],
    nutritionFacts: {
      calories: 300,
      protein: 35,
      fat: 10,
      carb: 12,
      faber: 5,
      sodium: 2,
    },
    tips: ["Use lemon dressing", "Serve fresh"],
  },

  {
    name: "Pizza Margherita",
    imegUrl:
      "https://images.unsplash.com/photo-1601924582975-7cba4a3a8d4d?q=80&w=800",
    description: "Classic pizza with tomato sauce and mozzarella",
    category: "Italian",
    level: "Intermediate",
    ratingsAverage: 4.9,
    retingsQuntity: 650,
    prepTime: 20,
    cookingTime: 15,
    servings: 3,
    ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil"],
    instructions: ["Prepare dough", "Add toppings", "Bake in oven"],
    nutritionFacts: {
      calories: 600,
      protein: 20,
      fat: 25,
      carb: 70,
      faber: 4,
      sodium: 6,
    },
    tips: ["Use fresh mozzarella", "Hot oven is key"],
  },

  {
    name: "Fried Rice",
    imegUrl:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800",
    description: "Quick fried rice with vegetables and eggs",
    category: "Asian",
    level: "Easy",
    ratingsAverage: 4.5,
    retingsQuntity: 290,
    prepTime: 10,
    cookingTime: 10,
    servings: 2,
    ingredients: ["Cooked rice", "Eggs", "Vegetables", "Soy sauce"],
    instructions: ["Cook eggs", "Add vegetables", "Add rice and sauce"],
    nutritionFacts: {
      calories: 350,
      protein: 12,
      fat: 10,
      carb: 50,
      faber: 4,
      sodium: 4,
    },
    tips: ["Use cold rice", "Don't overcook"],
  },

  {
    name: "Shawarma",
    imegUrl:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800",
    description: "Middle Eastern wrap with seasoned meat",
    category: "Middle Eastern",
    level: "Intermediate",
    ratingsAverage: 4.8,
    retingsQuntity: 420,
    prepTime: 20,
    cookingTime: 20,
    servings: 3,
    ingredients: ["Chicken or beef", "Pita bread", "Garlic sauce", "Pickles"],
    instructions: ["Season meat", "Cook meat", "Wrap in bread"],
    nutritionFacts: {
      calories: 480,
      protein: 30,
      fat: 20,
      carb: 40,
      faber: 3,
      sodium: 5,
    },
    tips: ["Use garlic sauce", "Serve hot"],
  },

  {
    name: "Pancakes",
    imegUrl:
      "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=800",
    description: "Fluffy breakfast pancakes",
    category: "Breakfast",
    level: "Easy",
    ratingsAverage: 4.6,
    retingsQuntity: 350,
    prepTime: 10,
    cookingTime: 10,
    servings: 2,
    ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
    instructions: ["Mix ingredients", "Cook on pan"],
    nutritionFacts: {
      calories: 300,
      protein: 8,
      fat: 10,
      carb: 40,
      faber: 2,
      sodium: 2,
    },
    tips: ["Add honey", "Serve warm"],
  },

  {
    name: "Sushi",
    imegUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800",
    description: "Japanese sushi rolls with fresh fish",
    category: "Japanese",
    level: "Hard",
    ratingsAverage: 4.9,
    retingsQuntity: 600,
    prepTime: 30,
    cookingTime: 0,
    servings: 2,
    ingredients: ["Rice", "Nori", "Fish", "Vegetables"],
    instructions: ["Prepare rice", "Roll sushi", "Slice"],
    nutritionFacts: {
      calories: 250,
      protein: 20,
      fat: 5,
      carb: 30,
      faber: 3,
      sodium: 3,
    },
    tips: ["Use fresh fish", "Keep hands wet"],
  },

  {
    name: "Chocolate Cake",
    imegUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800",
    description: "Rich and moist chocolate cake",
    category: "Dessert",
    level: "Intermediate",
    ratingsAverage: 4.9,
    retingsQuntity: 700,
    prepTime: 20,
    cookingTime: 30,
    servings: 6,
    ingredients: ["Flour", "Cocoa", "Sugar", "Eggs", "Butter"],
    instructions: ["Mix ingredients", "Bake in oven"],
    nutritionFacts: {
      calories: 450,
      protein: 6,
      fat: 20,
      carb: 60,
      faber: 3,
      sodium: 2,
    },
    tips: ["Don't overbake", "Use dark chocolate"],
  },
];
var containerMeals = document.getElementById("containerMeals");

tryMeales();
function displayMeal(meal) {
  var ingredients = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredients += `
      <div class="ingredient-item">
        <span class="circle-num">${i + 1}</span>${meal.ingredients[i]}
      </div>
    `;
  }

  var instructions = "";
  for (var i = 0; i < meal.instructions.length; i++) {
    instructions += `
      <div class="instructions-item">
        <span class="circle-num">${i + 1}</span>${meal.instructions[i]}
      </div>
    `;
  }

  var tips = "";
  for (var i = 0; i < meal.tips.length; i++) {
    tips += `
      <div class="tips-box mb-3 d-flex align-items-center">
        <div class="fs-3 text-danger me-3">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <div class="tips-text">
          <p>${meal.tips[i]}</p>
        </div>
      </div>
    `;
  }

  containerMeals.innerHTML = `
    <div class="row recipe-card bg-white">
      
      <div class="col-md-5 left-img p-0">
        <img src="${meal.imegUrl}" class="w-100"/>

        <div class="rating-badge">
          <i class="fa-solid fa-star"></i>
          <span> ${meal.ratingsAverage}</span>
          <span class="text-secondary fs-6">(${meal.retingsQuntity} reviews)</span>
          
        </div>

        <div class="info-box">
          <div class="d-flex flex-column align-items-center">
            <i class="fa-solid fa-clock text-warning"></i>
            <span class="text-secondary">Prep</span>
            <p>${meal.prepTime} min</p>
          </div>

          <div class="d-flex flex-column align-items-center">
            <i class="fa-solid fa-fire text-danger"></i>
            <span class="text-secondary">Cook</span>
            <p>${meal.cookingTime} min</p>
          </div>

          <div class="d-flex flex-column align-items-center">
            <i class="fa-solid fa-users text-primary"></i>
            <span class="text-secondary">Servings</span>
            <p>${meal.servings}</p>
          </div>
        </div>
      </div>

      <div class="col-md-7 p-4 ">
        <div class="mb-2 position-relative">
          <span class="tag">${meal.level}</span>
          <span class="tag blue">${meal.category}</span>
          <span class="icon orange"
              ><i class="fa-solid fa-bookmark"></i
            ></span>
            <span class="icon orang1"
              ><i class="fa-solid fa-share-nodes"></i
            ></span>
        </div>

        <h2 class="fw-bold">${meal.name}</h2>
        <p class="text-secondary">${meal.description}</p>

        <ul class="nav nav-tabs">
          <li class="nav-item">
            <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ing"><i class="fa-solid fa-list-check"></i>Ingredients</button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#inst"><i class="fa-solid fa-book-open"></i> Instructions</button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nut"><i class="fa-solid fa-chart-pie"></i> Nutrition</button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips"><i class="fa-solid fa-lightbulb"></i> Tips</button>
          </li>
        </ul>

        <div class="tab-content mt-3">
          <div class="tab-pane fade show active" id="ing">
            ${ingredients}
          </div>

          <div class="tab-pane fade" id="inst">
            ${instructions}
          </div>

       <div class="tab-pane fade" id="nut">
  
  <div class="nutrition-item mb-3 d-flex justify-content-between align-items-center p-3 rounded-4">
    <div class="d-flex">
      <span class="Protein"><i class="fa-solid fa-dumbbell"></i></span>
      <p class="py-3">Protein</p>
    </div>
    <h3 class="fs-5">${meal.nutritionFacts.protein}g</h3>
  </div>

  <div class="nutrition-item mb-3 d-flex justify-content-between align-items-center p-3 rounded-4">
    <div class="d-flex">
      <span class="calories"><i class="fa-solid fa-fire"></i></span>
      <p class="py-3">Calories</p>
    </div>
    <h3 class="fs-5">${meal.nutritionFacts.calories} kcal</h3>
  </div>

  <div class="nutrition-item mb-3 d-flex justify-content-between align-items-center p-3 rounded-4">
    <div class="d-flex">
      <span class="Fat"><i class="fa-solid fa-droplet"></i></span>
      <p class="py-3">Fat</p>
    </div>
    <h3 class="fs-5">${meal.nutritionFacts.fat}g</h3>
  </div>

  <div class="nutrition-item mb-3 d-flex justify-content-between align-items-center p-3 rounded-4">
    <div class="d-flex">
      <span class="Carbohydrates"><i class="fa-brands fa-pagelines"></i></span>
      <p class="py-3">Carbohydrates</p>
    </div>
    <h3 class="fs-5">${meal.nutritionFacts.carb}g</h3>
  </div>

  <div class="nutrition-item mb-3 d-flex justify-content-between align-items-center p-3 rounded-4">
    <div class="d-flex">
      <span class="Fiber"><i class="fa-solid fa-seedling"></i></span>
      <p class="py-3">Fiber</p>
    </div>
    <h3 class="fs-5">${meal.nutritionFacts.faber}g</h3>
  </div>

  <div class="nutrition-item d-flex justify-content-between align-items-center p-3 rounded-4">
    <div class="d-flex">
      <span class="Sodium"><i class="fa-solid fa-seedling"></i></span>
      <p class="py-3">Sodium</p>
    </div>
    <h3 class="fs-5">${meal.nutritionFacts.sodium}g</h3>
  </div>

</div>

          <div class="tab-pane fade" id="tips">
            ${tips}
          </div>
        </div>

        <button onclick="tryMeales()" class="try btn btn-primary mt-3 border-0">
         <i class="fa-solid fa-arrows-rotate"></i> Try Another Recipe
        </button>
      </div>
    </div>
  `;
}

function tryMeales() {
  var randomIndex = Math.floor(Math.random() * meals.length);
  displayMeal(meals[randomIndex]);
}
