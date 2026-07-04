/// recipes array

var recipes = [
  {
    title: 'Classic Beef Burger',
    description: 'Juicy homemade burger with all the fixings',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.6',
    reviews: '(421 reviews)',
    prepTime: '15 min',
    cookTime: '20 min',
    serving: '4 people',
    difficulty: 'Easy',
    region: 'American',
    ingredients: [
      '500g ground beef (80/20)',
      '4 burger buns',
      '4 slices cheddar cheese',
      'Lettuce leaves',
      'Tomato slices',
      'Red onion, sliced',
      'Pickles',
    ],
    instructions: [
      'Preheat your grill or pan.',
      'Form the beef into 4 equal patties.',
      'Grill for about 4-5 minutes on each side.',
      'Place a slice of cheese on each patty during the last minute.',
      'Toast the buns and assemble the burgers.',
    ],
    nutrition: [
      { label: 'Calories', value: '650 kcal' },
      { label: 'Fat', value: '35g' },
      { label: 'Carbs', value: '40g' },
      { label: 'Protein', value: '35g' },
    ],

    tips: [
      "Don't press the patties while cooking, it squeezes out the juices.",
      'Let the meat rest a few minutes before cooking.',
      'Toast the buns for extra flavor and texture.',
    ],
  },
  {
    title: 'Creamy Garlic Pasta',
    description: 'Rich and comforting pasta ready in under 30 minutes',
    image:
      'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.8',
    reviews: '(892 reviews)',
    prepTime: '10 min',
    cookTime: '15 min',
    serving: '2 people',
    difficulty: 'Medium',
    region: 'Italian',
    ingredients: [
      '250g penne pasta',
      '3 cloves garlic, minced',
      '1 cup heavy cream',
      '1/2 cup parmesan cheese',
      'Fresh parsley for garnish',
    ],
    instructions: [
      'Boil pasta in salted water until al dente.',
      'Sauté garlic in a pan with butter.',
      'Stir in heavy cream and simmer.',
      'Add parmesan cheese and stir until melted.',
      'Toss pasta in the sauce and serve.',
    ],

    nutrition: [
      { label: 'Calories', value: '550 kcal' },
      { label: 'Fat', value: '28g' },
      { label: 'Carbs', value: '60g' },
      { label: 'Protein', value: '15g' },
    ],

    tips: [
      'Reserve a splash of pasta water to loosen the sauce if needed.',
      'Use freshly grated parmesan for the best melt.',
      'Toss the pasta off the heat so the sauce does not split.',
    ],
  },
  {
    title: 'Vegetable Stir Fry',
    description: 'Quick and healthy stir-fried vegetables with a savory sauce',
    image:
      'https://plus.unsplash.com/premium_photo-1664475934279-2631a25c42ce?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.7',
    reviews: '(678 reviews)',
    prepTime: '10 min',
    cookTime: '10 min',
    serving: '3 people',
    difficulty: 'Easy',
    region: 'Asian',
    ingredients: [
      '1 cup broccoli florets',
      '1 cup bell peppers, sliced',
      '1 cup carrots, sliced',
      '2 cloves garlic, minced',
      '2 tbsp soy sauce',
      '1 tbsp sesame oil',
      '1 tsp cornstarch mixed with 2 tbsp water (optional)',
    ],
    instructions: [
      'Heat sesame oil in a wok or large pan.',
      'Add garlic and sauté for 30 seconds.',
      'Add vegetables and stir-fry for 5-7 minutes until tender-crisp.',
      'Add soy sauce and stir to coat.',
      'If using, add cornstarch mixture to thicken the sauce.',
    ],
    nutrition: [
      { label: 'Calories', value: '200 kcal' },
      { label: 'Fat', value: '10g' },
      { label: 'Carbs', value: '25g' },
      { label: 'Protein', value: '5g' },
    ],
    tips: [
      'Use a variety of colorful vegetables for more nutrients.',
      'Cook on high heat for a quick stir-fry to retain crunchiness.',
      'Serve over steamed rice or noodles for a complete meal.',
    ],
  },
  {
    title: 'Chocolate Chip Cookies',
    description: 'Classic chewy chocolate chip cookies',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.9',
    reviews: '(1,234 reviews)',
    prepTime: '15 min',
    cookTime: '10 min',
    serving: '24 cookies',
    difficulty: 'Easy',
    region: 'American',
    ingredients: [
      '2 1/4 cups all-purpose flour',
      '1 tsp baking soda',
      '1 tsp salt',
      '1 cup unsalted butter, softened',
      '3/4 cup granulated sugar',
      '3/4 cup packed brown sugar',
      '1 tsp vanilla extract',
      '2 large eggs',
      '2 cups semi-sweet chocolate chips',
    ],
    instructions: [
      'Preheat oven   to 375°F (190°C).',
      'Combine flour, baking soda, and salt in a small bowl.',
      'In a large bowl, beat butter, granulated sugar, brown sugar, and vanilla extract until creamy.',
      'Add eggs one at a time, beating well after each addition.',
      'Gradually beat in flour mixture.',
      'Stir in chocolate chips.',
      'Drop by rounded tablespoon onto ungreased baking sheets.',
      'Bake for 9-11 minutes or until golden brown.',
      'Cool on baking sheets for 2 minutes; remove to wire racks to cool completely.',
    ],
    nutrition: [
      { label: 'Calories', value: '200 kcal' },
      { label: 'Fat', value: '10g' },
      { label: 'Carbs', value: '25g' },
      { label: 'Protein', value: '3g' },
    ],
    tips: [
      'For chewier cookies, slightly underbake them.',
      'Use room temperature butter for better mixing.',
      'Chill the dough for 30 minutes before baking for thicker cookies.',
    ],
  },
  {
    title: 'Caesar Salad',
    description: 'Crisp romaine lettuce with creamy Caesar dressing',
    image:
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.5',
    reviews: '(345 reviews)',
    prepTime: '15 min',
    cookTime: '0 min',
    serving: '2 people',
    difficulty: 'Easy',
    region: 'Italian',
    ingredients: [
      '1 head romaine lettuce, chopped',
      '1/4 cup grated Parmesan cheese',
      '1/2 cup croutons',
      '1/4 cup Caesar dressing',
      'Salt and pepper to taste',
    ],
    instructions: [
      'In a large bowl, combine chopped romaine lettuce, Parmesan cheese, and croutons.',
      'Drizzle with Caesar dressing and toss to coat evenly.',
      'Season with salt and pepper to taste.',
      'Serve immediately.',
    ],
    nutrition: [
      { label: 'Calories', value: '150 kcal' },
      { label: 'Fat', value: '10g' },
      { label: 'Carbs', value: '10g' },
      { label: 'Protein', value: '5g' },
    ],
    tips: [
      'Use fresh romaine lettuce for the best texture.',
      'Make your own croutons for added flavor.',
      'Add grilled chicken or shrimp for a protein boost.',
    ],
  },
  {
    title: 'Mango Smoothie',
    description: 'Refreshing mango smoothie with a tropical twist',
    image:
      'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.7',
    reviews: '(567 reviews)',
    prepTime: '5 min',
    cookTime: '0 min',
    serving: '2 people',
    difficulty: 'Easy',
    region: 'Tropical',
    ingredients: [
      '1 cup fresh or frozen mango chunks',
      '1/2 cup Greek yogurt',
      '1/2 cup orange juice',
      '1 tbsp honey (optional)',
      'Ice cubes (optional)',
    ],
    instructions: [
      'In a blender, combine mango chunks, Greek yogurt, and orange juice.',
      'Add honey if desired for extra sweetness.',
      'Blend until smooth and creamy.',
      'Add ice cubes if you prefer a colder smoothie and blend again.',
      'Pour into glasses and serve immediately.',
    ],
    nutrition: [
      { label: 'Calories', value: '180 kcal' },
      { label: 'Fat', value: '2g' },
      { label: 'Carbs', value: '35g' },
      { label: 'Protein', value: '5g' },
    ],
    tips: [
      'Use frozen mango chunks for a thicker smoothie.',
      'Add a splash of coconut milk for a tropical flavor.',
      'Garnish with fresh mint leaves for presentation.',
    ],
  },
  {
    title: 'Grilled Salmon',
    description: 'Perfectly grilled salmon with a lemon butter sauce',
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.8',
    reviews: '(789 reviews)',
    prepTime: '10 min',
    cookTime: '15 min',
    serving: '2 people',
    difficulty: 'Medium',
    region: 'Seafood',
    ingredients: [
      '2 salmon fillets',
      '1 tbsp olive oil',
      'Salt and pepper to taste',
      '1 lemon, sliced',
      '2 tbsp butter',
      '2 cloves garlic, minced',
    ],
    instructions: [
      'Preheat the grill to medium-high heat.',
      'Brush salmon fillets with olive oil and season with salt and pepper.',
      'Place salmon on the grill, skin-side down, and cook for 6-8 minutes.',
      'Flip the salmon and cook for another 4-6 minutes until cooked through.',
      'In a small saucepan, melt butter and sauté garlic until fragrant.',
      'Drizzle the lemon butter sauce over the grilled salmon before serving.',
    ],
    nutrition: [
      { label: 'Calories', value: '350 kcal' },
      { label: 'Fat', value: '20g' },
      { label: 'Carbs', value: '0g' },
      { label: 'Protein', value: '35g' },
    ],
    tips: [
      'Use a fish basket or foil to prevent sticking on the grill.',
      'Let the salmon rest for a few minutes before serving.',
      'Serve with steamed vegetables or a side salad for a complete meal.',
    ],
  },
  {
    title: 'Avocado Toast',
    description: 'Simple and delicious avocado toast with a poached egg',
    image:
      'https://images.unsplash.com/photo-1687276287139-88f7333c8ca4?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.6',
    reviews: '(456 reviews)',
    prepTime: '5 min',
    cookTime: '5 min',
    serving: '1 person',
    difficulty: 'Easy',
    region: 'Breakfast',
    ingredients: [
      '1 slice of whole-grain bread',
      '1/2 ripe avocado',
      '1 poached egg',
      'Salt and pepper to taste',
      'Red pepper flakes (optional)',
    ],
    instructions: [
      'Toast the slice of whole-grain bread to your desired level of crispiness.',
      'Mash the avocado in a bowl and season with salt and pepper.',
      'Spread the mashed avocado evenly on the toasted bread.',
      'Top with the poached egg.',
      'Sprinkle with red pepper flakes if desired.',
    ],
    nutrition: [
      { label: 'Calories', value: '250 kcal' },
      { label: 'Fat', value: '15g' },
      { label: 'Carbs', value: '20g' },
      { label: 'Protein', value: '10g' },
    ],
    tips: [
      'Use ripe avocados for the best flavor and texture.',
      'Poach the egg to your preferred level of doneness.',
      'Add a squeeze of lemon juice to the avocado for extra freshness.',
    ],
  },
  {
    title: 'Chicken Tacos',
    description: 'Flavorful chicken tacos with fresh toppings',
    image:
      'https://plus.unsplash.com/premium_photo-1661730329741-b3bf77019b39?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.7',
    reviews: '(678 reviews)',
    prepTime: '15 min',
    cookTime: '20 min',
    serving: '4 people',
    difficulty: 'Medium',
    region: 'Mexican',
    ingredients: [
      '500g chicken breast, diced',
      '1 tbsp olive oil',
      '1 tsp chili powder',
      '1 tsp cumin',
      'Salt and pepper to taste',
      '8 small tortillas',
      'Toppings: shredded lettuce, diced tomatoes, shredded cheese, sour cream, salsa',
    ],
    instructions: [
      'Heat olive oil in a pan over medium heat.',
      'Add diced chicken and season with chili powder, cumin, salt, and pepper.',
      'Cook until the chicken is fully cooked and no longer pink.',
      'Warm the tortillas in a separate pan or microwave.',
      'Assemble the tacos by placing cooked chicken on each tortilla and adding desired toppings.',
    ],
    nutrition: [
      { label: 'Calories', value: '300 kcal' },
      { label: 'Fat', value: '12g' },
      { label: 'Carbs', value: '30g' },
      { label: 'Protein', value: '20g' },
    ],
    tips: [
      'Marinate the chicken for extra flavor before cooking.',
      'Use fresh toppings for the best taste and texture.',
      'Serve with lime wedges for added zest.',
    ],
  },
  {
    title: 'Banana Pancakes',
    description: 'Fluffy banana pancakes perfect for breakfast',
    image:
      'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.8',
    reviews: '(789 reviews)',
    prepTime: '10 min',
    cookTime: '15 min',
    serving: '4 people',
    difficulty: 'Easy',
    region: 'Breakfast',
    ingredients: [
      '1 cup all-purpose flour',
      '1 tbsp sugar',
      '1 tsp baking powder',
      '1/2 tsp baking soda',
      '1/4 tsp salt',
      '1 cup buttermilk',
      '1 large egg',
      '2 tbsp melted butter',
      '2 ripe bananas, mashed',
    ],
    instructions: [
      'In a bowl, mix together flour, sugar, baking powder, baking soda, and salt.',
      'In another bowl, whisk together buttermilk, egg, and melted butter.',
      'Combine the wet and dry ingredients, then fold in the mashed bananas.',
      'Heat a non-stick pan over medium heat and pour 1/4 cup of batter for each pancake.',
      'Cook until bubbles form on the surface, then flip and cook until golden brown.',
    ],
    nutrition: [
      { label: 'Calories', value: '220 kcal' },
      { label: 'Fat', value: '8g' },
      { label: 'Carbs', value: '35g' },
      { label: 'Protein', value: '5g' },
    ],
    tips: [
      'Use ripe bananas for natural sweetness and better flavor.',
      'Do not overmix the batter; it should be slightly lumpy.',
      'Serve with maple syrup or fresh fruit for added taste.',
    ],
  },
  {
    title: 'Caprese Salad',
    description:
      'A classic Italian salad with fresh mozzarella, tomatoes, and basil',
    image:
      'https://plus.unsplash.com/premium_photo-1671403964050-f7756da6c60b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.9',
    reviews: '(654 reviews)',
    prepTime: '10 min',
    cookTime: '0 min',
    serving: '2 people',
    difficulty: 'Easy',
    region: 'Italian',
    ingredients: [
      '2 large tomatoes, sliced',
      '1 ball fresh mozzarella cheese, sliced',
      'Fresh basil leaves',
      '2 tbsp olive oil',
      'Salt and pepper to taste',
    ],
    instructions: [
      'Arrange the tomato and mozzarella slices on a plate.',
      'Tuck the basil leaves between the slices.',
      'Drizzle with olive oil and season with salt and pepper.',
    ],
    nutrition: [
      { label: 'Calories', value: '150 kcal' },
      { label: 'Fat', value: '12g' },
      { label: 'Carbs', value: '6g' },
      { label: 'Protein', value: '8g' },
    ],
    tips: [
      'Use the ripest tomatoes for the best flavor.',
      'Let the mozzarella sit at room temperature for better texture.',
      'Fresh basil is key to the authentic taste.',
    ],
  },
  {
    title: 'Greek Yogurt Parfait',
    description:
      'A refreshing layered dessert with Greek yogurt, granola, and fresh berries',
    image:
      'https://images.unsplash.com/photo-1530259152377-3a014e1092e0?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.7',
    reviews: '(423 reviews)',
    prepTime: '10 min',
    cookTime: '0 min',
    serving: '2 people',
    difficulty: 'Easy',
    region: 'Dessert',
    ingredients: [
      '1 cup Greek yogurt',
      '1/2 cup granola',
      '1/2 cup mixed berries',
      '1 tbsp honey',
      '1 tsp vanilla extract',
    ],
    instructions: [
      'Layer the Greek yogurt and granola in a glass or bowl.',
      'Top with mixed berries and drizzle with honey.',
      'Add vanilla extract and mix well.',
    ],
    nutrition: [
      { label: 'Calories', value: '200 kcal' },
      { label: 'Fat', value: '5g' },
      { label: 'Carbs', value: '25g' },
      { label: 'Protein', value: '15g' },
    ],
    tips: [
      'Use plain Greek yogurt for the best texture.',
      'Add a pinch of cinnamon for extra flavor.',
      'Serve immediately for the best consistency.',
    ],
  },
  {
    title: 'Shrimp Scampi',
    description: 'Garlic butter shrimp served over pasta',
    image:
      'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?q=80&w=1045&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.8',
    reviews: '(512 reviews)',
    prepTime: '10 min',
    cookTime: '15 min',
    serving: '2 people',
    difficulty: 'Medium',
    region: 'Italian',
    ingredients: [
      '200g shrimp, peeled and deveined',
      '2 tbsp butter',
      '3 cloves garlic, minced',
      '1/4 cup white wine',
      '1/4 cup chicken broth',
      '1 tbsp lemon juice',
      'Salt and pepper to taste',
      'Cooked pasta for serving',
    ],
    instructions: [
      'In a pan, melt butter over medium heat.',
      'Add garlic and sauté for 1 minute until fragrant.',
      'Add shrimp and cook until pink, about 2-3 minutes per side.',
      'Pour in white wine, chicken broth, and lemon juice. Simmer for 2-3 minutes.',
      'Season with salt and pepper to taste.',
      'Serve over cooked pasta and garnish with parsley if desired.',
    ],
    nutrition: [
      { label: 'Calories', value: '300 kcal' },
      { label: 'Fat', value: '15g' },
      { label: 'Carbs', value: '20g' },
      { label: 'Protein', value: '25g' },
    ],
    tips: [
      'Do not overcook the shrimp; they cook quickly.',
      'Use fresh lemon juice for the best flavor.',
      'Serve immediately for the best taste and texture.',
    ],
  },
  {
    title: 'Quinoa Salad',
    description: 'A healthy and refreshing quinoa salad with vegetables',
    image:
      'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: '4.6',
    reviews: '(389 reviews)',
    prepTime: '15 min',
    cookTime: '15 min',
    serving: '4 people',
    difficulty: 'Easy',
    region: 'Healthy',
    ingredients: [
      '1 cup quinoa, rinsed',
      '2 cups water or vegetable broth',
      '1 cup cherry tomatoes, halved',
      '1 cucumber, diced',
      '1/4 cup red onion, finely chopped',
      '1/4 cup feta cheese, crumbled',
      '2 tbsp olive oil',
      '1 tbsp lemon juice',
      'Salt and pepper to taste',
    ],
    instructions: [
      'In a pot, bring water or vegetable broth to a boil. Add quinoa, reduce heat, cover, and simmer for 15 minutes or until water is absorbed.',
      'Fluff the quinoa with a fork and let it cool slightly.',
      'In a large bowl, combine cooked quinoa, cherry tomatoes, cucumber, red onion, and feta cheese.',
      'In a small bowl, whisk together olive oil, lemon juice, salt, and pepper.',
      'Pour the dressing over the salad and toss to combine.',
    ],
    nutrition: [
      { label: 'Calories', value: '250 kcal' },
      { label: 'Fat', value: '10g' },
      { label: 'Carbs', value: '30g' },
      { label: 'Protein', value: '8g' },
    ],
    tips: [
      'Rinse quinoa thoroughly to remove its natural bitterness.',
      'Let the salad chill in the refrigerator for an hour before serving for better flavor.',
      'Add fresh herbs like parsley or mint for extra freshness.',
    ],
  },
];

var currentIndex = recipes[0];
var recipeImage = document.getElementById('recipeImage');
var rating = document.getElementById('rating');
var reviews = document.getElementById('reviews');
var prepTime = document.getElementById('prep-time');
var prepDuration = document.getElementById('prep-duration');
var cookTime = document.getElementById('cook-time');
var cookDuration = document.getElementById('cook-duration');
var servings = document.getElementById('servings');
var people = document.getElementById('people');
var difficulty = document.getElementById('difficulty');
var region = document.getElementById('region');
var recipeName = document.getElementById('recipe-name');
var ingredientList = document.getElementById('ingredient-list');
var recipeTittle = document.getElementById('recipe-tittle');
var stepsList = document.getElementById('steps-list');
var tipsList = document.getElementById('tips-list');
var nutritionList = document.getElementById('nutritionGrid');
var recipeButton = document.getElementById('btn');

function generateRandomRecipe() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  return recipes[randomIndex];
}
console.log(generateRandomRecipe());

function updateContent(recipe) {
  rating.innerHTML = recipe.rating;
  reviews.innerHTML = recipe.reviews;
  prepTime.innerHTML = recipe.prepTime;
  prepDuration.innerHTML = recipe.prepTime;
  cookTime.innerHTML = recipe.cookTime;
  cookDuration.innerHTML = recipe.cookTime;
  servings.innerHTML = recipe.serving;
  difficulty.innerHTML = recipe.difficulty;
  region.innerHTML = recipe.region;
  recipeName.innerHTML = recipe.title;
  recipeTittle.innerHTML = recipe.description;
  recipeImage.src = recipe.image;

  var listItems = '';

  for (var i = 0; i < recipe.ingredients.length; i++) {
    listItems += '<li>' + recipe.ingredients[i] + '</li>';
  }
  ingredientList.innerHTML = listItems;

  currentIndex = recipe;

  switchTabs('ingredients');
}

function clickHandle() {
  var newMeal = generateRandomRecipe();
  updateContent(newMeal);
}
console.log(updateContent(generateRandomRecipe()));

function switchTabs(tabName) {
  var emptyHtml = '';

  var allPanels = document.getElementsByClassName('tab');
  for (var p = 0; p < allPanels.length; p++) {
    allPanels[p].classList.remove('active');
  }

  if (tabName === 'ingredients') {
    for (var i = 0; i < currentIndex.ingredients.length; i++) {
      emptyHtml += '<li>' + currentIndex.ingredients[i] + '</li>';
    }

    ingredientList.innerHTML = emptyHtml;
    document.getElementById('ingredients').classList.add('active');
  } else if (tabName === 'instructions') {
    for (var i = 0; i < currentIndex.instructions.length; i++) {
      emptyHtml += '<li>' + currentIndex.instructions[i] + '</li>';
    }
    stepsList.innerHTML = emptyHtml;
    document.getElementById('instructions').classList.add('active');
  } else if (tabName === 'nutrition') {
    emptyHtml = '<div class="row g-2">';
    for (var i = 0; i < currentIndex.nutrition.length; i++) {
      emptyHtml +=
        '<div class="col-6">' +
        '<div class="nutrition-box p-2 bg-white rounded-3">' +
        '<div class="text-muted small">' +
        currentIndex.nutrition[i].label +
        '</div>' +
        '<div class="fw-bold">' +
        currentIndex.nutrition[i].value +
        '</div>' +
        '</div></div>';
    }
    emptyHtml += '</div>';
    nutritionList.innerHTML = emptyHtml;
    document.getElementById('nutrition').classList.add('active');
  } else if (tabName === 'tips') {
    for (var i = 0; i < currentIndex.tips.length; i++) {
      emptyHtml += '<li>' + currentIndex.tips[i] + '</li>';
    }
    tipsList.innerHTML = emptyHtml;
    document.getElementById('tips').classList.add('active');
  }
}
