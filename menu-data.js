// Every dish on the website. To change a price or add a dish, edit this file only.
//   id        used in the dish page address (dish.html?id=...), must be unique
//   category  drinks, appetizer, main or dessert
//   section   the box on the menu page the dish appears in
//   image     optional photo
//   bestseller  optional, true shows the label
const DISHES = [
  // ---------- Drinks ----------
  {"id": "espresso", "name": "Espresso", "price": 1, "category": "drinks", "section": "Coffee", "description": "A small, strong shot made by pushing hot water through finely ground coffee under pressure. It is topped with a golden-brown layer called crema.", "image": "images/espresso.jpg", "bestseller": true},
  {"id": "cafe-latte", "name": "Cafe Latte", "price": 2, "category": "drinks", "section": "Coffee", "description": "Espresso blended with plenty of steamed milk and finished with a thin layer of foam. Smooth, mellow and often decorated with latte art.", "image": "images/cafe-latte.jpg", "bestseller": true},
  {"id": "cappuccino", "name": "Cappuccino", "price": 3, "category": "drinks", "section": "Coffee", "description": "Espresso topped with equal measures of steamed milk and thick milk foam."},
  {"id": "coffee", "name": "Coffee", "price": 2, "category": "drinks", "section": "Coffee", "description": "A classic cup of freshly brewed coffee."},
  {"id": "americano", "name": "Americano", "price": 2, "category": "drinks", "section": "Coffee", "description": "Espresso lengthened with hot water for a smooth, full cup."},
  {"id": "cold-brew", "name": "Cold Brew", "price": 1, "category": "drinks", "section": "Coffee", "description": "Coffee steeped slowly in cold water and served chilled."},
  {"id": "irish-coffee", "name": "Irish Coffee", "price": 2, "category": "drinks", "section": "Coffee", "description": "Hot coffee with Irish whiskey and sugar, topped with cream. Contains alcohol."},
  {"id": "darjeeling-tea", "name": "Darjeeling Tea", "price": 1, "category": "drinks", "section": "Tea", "description": "Grown in the hills around Darjeeling, West Bengal. A light, fragrant tea, best enjoyed without too much milk.", "image": "images/darjeeling-tea.jpg", "bestseller": true},
  {"id": "fermented-tea", "name": "Fermented Tea", "price": 1, "category": "drinks", "section": "Tea", "description": "Also called dark tea. The leaves are aged with the help of microbes, which gives a deep colour and an earthy, smooth taste.", "image": "images/fermented-tea.jpg", "bestseller": true},
  {"id": "chai", "name": "Chai", "price": 1, "category": "drinks", "section": "Tea", "description": "Black tea simmered with milk, sugar and warming spices."},
  {"id": "rose-tea", "name": "Rose Tea", "price": 2, "category": "drinks", "section": "Tea", "description": "A fragrant tea scented with rose petals."},
  {"id": "green-tea", "name": "Green Tea", "price": 1, "category": "drinks", "section": "Tea", "description": "Lightly processed tea leaves with a fresh, grassy taste."},
  {"id": "black-tea", "name": "Black Tea", "price": 1, "category": "drinks", "section": "Tea", "description": "A strong, full-bodied tea, served plain or with milk."},
  {"id": "masala-chai", "name": "Masala Chai", "price": 2, "category": "drinks", "section": "Tea", "description": "Indian spiced tea brewed with milk, ginger and cardamom."},

  // ---------- Appetizer ----------
  {"id": "broccoli-cheddar-soup", "name": "Broccoli Cheddar Soup", "price": 3, "category": "appetizer", "section": "Soups", "description": "Chopped broccoli and shredded carrot simmered in a thick, velvety cheddar sauce. Warm and comforting.", "image": "images/broccoli-soup.jpg", "bestseller": true},
  {"id": "creamy-french-onion-soup", "name": "Creamy French Onion Soup", "price": 5, "category": "appetizer", "section": "Soups", "description": "Slowly caramelised onions in a rich stock, topped with toasted bread and melted cheese.", "image": "images/onion-soup.jpg", "bestseller": true},
  {"id": "thai-tomato-soup", "name": "Thai Tomato Soup", "price": 5, "category": "appetizer", "section": "Soups", "description": "Tomato soup with coconut milk, lemongrass and a gentle kick of chilli."},
  {"id": "rustic-italian-soup", "name": "Rustic Italian Soup", "price": 4, "category": "appetizer", "section": "Soups", "description": "A hearty soup of vegetables, beans and Italian herbs."},
  {"id": "caribbean-potato-soup", "name": "Caribbean Potato Soup", "price": 5, "category": "appetizer", "section": "Soups", "description": "A thick potato soup seasoned with Caribbean-style spices."},
  {"id": "vegan-corn-chowder", "name": "Vegan Corn Chowder", "price": 4, "category": "appetizer", "section": "Soups", "description": "A creamy, dairy-free soup of sweetcorn and potato."},
  {"id": "saimin-hawaiis-noodle-soup", "name": "Saimin - Hawaii's Noodle Soup", "price": 3, "category": "appetizer", "section": "Soups", "description": "A Hawaiian favourite of soft wheat noodles in a light savoury broth."},
  {"id": "macaroni-salad", "name": "Macaroni Salad", "price": 2, "category": "appetizer", "section": "Salads", "description": "A chilled salad of elbow macaroni, crunchy celery, onion and pickles in a creamy mayonnaise dressing.", "image": "images/macaroni-salad.jpg", "bestseller": true},
  {"id": "caesar-salad", "name": "Caesar Salad", "price": 3, "category": "appetizer", "section": "Salads", "description": "Crisp romaine lettuce and croutons tossed in Caesar dressing and finished with shaved Parmesan.", "image": "images/caesar-salad.jpg", "bestseller": true},
  {"id": "zucchini-salad", "name": "Zucchini Salad", "price": 2, "category": "appetizer", "section": "Salads", "description": "Thin slices of zucchini with herbs and a light lemon dressing."},
  {"id": "roasted-chickpea-salad", "name": "Roasted Chickpea Salad", "price": 3, "category": "appetizer", "section": "Salads", "description": "Crunchy roasted chickpeas with fresh vegetables and greens."},
  {"id": "tomato-avocado-salad", "name": "Tomato & Avocado Salad", "price": 3, "category": "appetizer", "section": "Salads", "description": "Ripe tomato and creamy avocado with a simple dressing."},
  {"id": "summer-corn-salad", "name": "Summer Corn Salad", "price": 2, "category": "appetizer", "section": "Salads", "description": "Sweetcorn, tomato and herbs tossed with lime."},
  {"id": "waldorf-salad", "name": "Waldorf Salad", "price": 3, "category": "appetizer", "section": "Salads", "description": "Apple, celery, grapes and walnuts in a creamy dressing."},

  // ---------- Main Course ----------
  {"id": "baked-beans-with-buttered-rice", "name": "Baked Beans with Buttered Rice", "price": 8, "category": "main", "section": "Lunch", "description": "Slow-baked beans in a savoury Spanish-style sauce, served over buttered rice.", "image": "images/baked-beans.jpg", "bestseller": true},
  {"id": "american-chopsuey", "name": "American Chopsuey", "price": 6, "category": "main", "section": "Lunch", "description": "A one-pot favourite: macaroni cooked with beef and vegetables in a sweet and tangy tomato sauce.", "image": "images/american-chopsuey.jpg", "bestseller": true},
  {"id": "corn-mushroom-baked-dish", "name": "Corn Mushroom Baked Dish", "price": 8, "category": "main", "section": "Lunch", "description": "Sweetcorn and mushrooms baked in a creamy sauce with a golden cheese top."},
  {"id": "chilli-con-carne", "name": "Chilli Con Carne", "price": 7, "category": "main", "section": "Lunch", "description": "Minced meat and kidney beans simmered in a spiced tomato sauce."},
  {"id": "mixed-vegetable-pie", "name": "Mixed Vegetable Pie", "price": 7, "category": "main", "section": "Lunch", "description": "Seasonal vegetables in a creamy sauce under a baked crust."},
  {"id": "stuffed-spinach-with-huancaina-sauce", "name": "Stuffed Spinach with Huancaina Sauce", "price": 7, "category": "main", "section": "Lunch", "description": "Spinach with a savoury filling, served with a creamy Peruvian chilli-cheese sauce."},
  {"id": "ragi-pancake-with-beet-cheese-sauce", "name": "Ragi Pancake with Beet Cheese Sauce", "price": 7, "category": "main", "section": "Lunch", "description": "Soft finger-millet pancakes with a bright beetroot and cheese sauce."},
  {"id": "creamy-low-sodium-mac-and-cheese", "name": "Creamy Low-Sodium Mac and Cheese", "price": 7, "category": "main", "section": "Dinner", "description": "Extra creamy macaroni with herbed soft cheese and sharp cheddar, made with less salt.", "image": "images/mac-and-cheese.jpg", "bestseller": true},
  {"id": "creamy-sun-dried-tomato-pasta", "name": "Creamy Sun-Dried Tomato Pasta", "price": 8, "category": "main", "section": "Dinner", "description": "Pasta in a creamy sauce of sun-dried tomatoes, garlic, basil and a little chilli, with mozzarella.", "image": "images/tomato-pasta.jpg", "bestseller": true},
  {"id": "easy-milk-and-cheese-casserole", "name": "Easy Milk and Cheese Casserole", "price": 8, "category": "main", "section": "Dinner", "description": "A comforting oven bake of milk and melted cheese."},
  {"id": "stuffed-acorn-squash", "name": "Stuffed Acorn Squash", "price": 7, "category": "main", "section": "Dinner", "description": "Roasted acorn squash filled with a savoury stuffing."},
  {"id": "green-rice-casserole", "name": "Green Rice Casserole", "price": 7, "category": "main", "section": "Dinner", "description": "Rice baked with green herbs, vegetables and cheese."},
  {"id": "creamed-spinach", "name": "Creamed Spinach", "price": 7, "category": "main", "section": "Dinner", "description": "Tender spinach cooked in a smooth, lightly seasoned cream sauce."},
  {"id": "vegan-gochujang-cauliflower-tacos", "name": "Vegan Gochujang Cauliflower Tacos", "price": 9, "category": "main", "section": "Dinner", "description": "Cauliflower in a spicy Korean chilli glaze, served in soft tacos."},

  // ---------- Dessert ----------
  {"id": "desert-honey-creme-brulee", "name": "Desert Honey Crème Brûlée", "price": 7, "category": "dessert", "section": "Cakes", "description": "A silky vanilla custard under a thin, crisp layer of caramelised sugar.", "image": "images/creme-brulee.jpg", "bestseller": true},
  {"id": "opera-cake", "name": "Opera Cake", "price": 7, "category": "dessert", "section": "Cakes", "description": "A classic French cake of almond sponge soaked in coffee syrup, layered with coffee buttercream and chocolate ganache, then glazed with chocolate.", "image": "images/opera-cake.jpg", "bestseller": true},
  {"id": "raspberry-cheesecake", "name": "Raspberry Cheesecake", "price": 8, "category": "dessert", "section": "Cakes", "description": "Creamy cheesecake on a biscuit base with raspberries."},
  {"id": "chocolate-mousse-cake", "name": "Chocolate Mousse Cake", "price": 7, "category": "dessert", "section": "Cakes", "description": "Light chocolate mousse layered on a soft chocolate sponge."},
  {"id": "almond-chewy-brownie", "name": "Almond Chewy Brownie", "price": 7, "category": "dessert", "section": "Cakes", "description": "A dense, chewy chocolate brownie with almonds."},
  {"id": "plum-cake", "name": "Plum Cake", "price": 8, "category": "dessert", "section": "Cakes", "description": "A moist, spiced fruit cake."},
  {"id": "tarta-de-santiago", "name": "Tarta de Santiago", "price": 8, "category": "dessert", "section": "Cakes", "description": "A traditional Spanish almond cake dusted with icing sugar."},
  {"id": "belgian-hazelnut-chocolate-scoop", "name": "Belgian Hazelnut Chocolate Scoop", "price": 6, "category": "dessert", "section": "Ice Cream", "description": "Rich Belgian chocolate ice cream with roasted hazelnut.", "image": "images/hazelnut-scoop.jpg", "bestseller": true},
  {"id": "blackcurrant-gelato", "name": "Blackcurrant Gelato", "price": 8, "category": "dessert", "section": "Ice Cream", "description": "Creamy gelato with the sharp, fruity tang of blackcurrants. Made for hot days.", "image": "images/blackcurrant-gelato.jpg", "bestseller": true},
  {"id": "roasted-almond-gelato", "name": "Roasted Almond Gelato", "price": 7, "category": "dessert", "section": "Ice Cream", "description": "Smooth gelato with the deep flavour of roasted almonds."},
  {"id": "bueno-scoop", "name": "Bueno Scoop", "price": 7, "category": "dessert", "section": "Ice Cream", "description": "Hazelnut and milk chocolate ice cream with crisp wafer pieces."},
  {"id": "melon-mediterraneo", "name": "Melon Mediterraneo", "price": 8, "category": "dessert", "section": "Ice Cream", "description": "A refreshing scoop made with sweet ripe melon."},
  {"id": "yoghourt-desnatado", "name": "Yoghourt Desnatado", "price": 6, "category": "dessert", "section": "Ice Cream", "description": "A light, tangy scoop made with skimmed yoghurt."},
  {"id": "almendras-al-caramelo", "name": "Almendras al Caramelo", "price": 7, "category": "dessert", "section": "Ice Cream", "description": "Ice cream with caramelised almonds."},
];
