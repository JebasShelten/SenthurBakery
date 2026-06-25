// Location: src/data.js

export const categoriesData = [
  { name: "Pastries", image: "https://images.unsplash.com/photo-1681218424681-b4f8228ecea9?auto=format&fit=crop&w=400&q=80" },
  { name: "Breads", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80" },
  { name: "Desserts", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80" },
  { name: "Cakes", image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=400&q=80" },
  { name: "Cookies", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=400&q=80" },
  { name: "Drinks", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=400&q=80" }
];

export const products = [
  // PASTRIES
  { id: 1, name: "Sri Senthur Special Butter Bun", price: 45, description: "Our signature soft bun stuffed with rich buttercream.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80", category: "Pastries", popular: true, special: true, fresh: false },
  { id: 2, name: "Butter Croissant", price: 140, description: "Flaky, buttery, and baked to golden perfection.", image: "https://images.unsplash.com/photo-1619540158662-bb74607515f2?auto=format&fit=crop&w=600&q=80", category: "Pastries", popular: true, special: false, fresh: true },
  { id: 3, name: "Chocolate Danish", price: 160, description: "Crispy layers of pastry filled with dark Belgian chocolate.", image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=600&q=80", category: "Pastries", popular: false, special: false, fresh: true },
  { id: 4, name: "Fruit Tart", price: 180, description: "Shortcrust pastry filled with vanilla custard and fresh berries.", image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80", category: "Pastries", popular: false, special: true, fresh: false },

  // BREADS
  { id: 5, name: "Artisan Sourdough Loaf", price: 180, description: "Freshly baked with a crisp crust and chewy center.", image: "https://images.unsplash.com/photo-1670843837159-ddae2ec115d4?auto=format&fit=crop&w=600&q=80", category: "Breads", popular: true, special: false, fresh: true },
  { id: 6, name: "Whole Wheat Baguette", price: 120, description: "Classic French style baguette made with organic wheat.", image: "https://images.unsplash.com/photo-1597079910443-60c43fc4f729?auto=format&fit=crop&w=600&q=80", category: "Breads", popular: false, special: false, fresh: true },
  { id: 7, name: "Garlic & Herb Focaccia", price: 150, description: "Italian flatbread topped with fresh herbs and olive oil.", image: "https://plus.unsplash.com/premium_photo-1700326967545-91adcec6af2a?auto=format&fit=crop&w=600&q=80", category: "Breads", popular: true, special: true, fresh: false },
  { id: 8, name: "Soft Milk Bread", price: 80, description: "Incredibly soft, tear-apart Japanese style milk bread.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80", category: "Breads", popular: false, special: false, fresh: true },

  // DESSERTS
  { id: 9, name: "Filter Coffee Éclair", price: 120, description: "Pastry filled with South Indian filter coffee cream.", image: "https://plus.unsplash.com/premium_photo-1669687924558-386bff1a0469?auto=format&fit=crop&w=600&q=80", category: "Desserts", popular: true, special: true, fresh: false },
  { id: 10, name: "Classic Tiramisu", price: 220, description: "Espresso-soaked ladyfingers layered with mascarpone.", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80", category: "Desserts", popular: false, special: false, fresh: false },
  { id: 11, name: "French Macarons (Box of 6)", price: 350, description: "Assorted delicate almond cookies with ganache filling.", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80", category: "Desserts", popular: true, special: false, fresh: false },
  { id: 12, name: "Lemon Meringue Pie", price: 160, description: "Tart lemon curd topped with toasted fluffy meringue.", image: "https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=600&q=80", category: "Desserts", popular: false, special: true, fresh: false },

  // CAKES
  { id: 13, name: "Classic Vanilla Chiffon", price: 450, description: "Light, airy vanilla cake topped with fresh berries.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80", category: "Cakes", popular: false, special: false, fresh: true },
  { id: 14, name: "Rich Dark Chocolate Truffle", price: 650, description: "Dense chocolate layers drenched in glossy ganache.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80", category: "Cakes", popular: true, special: true, fresh: false },
  { id: 15, name: "Red Velvet Dream", price: 550, description: "Soft red cocoa cake with premium cream cheese frosting.", image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=600&q=80", category: "Cakes", popular: true, special: false, fresh: true },
  { id: 16, name: "Pineapple Delight Slice", price: 110, description: "Spongy slice with fresh pineapple chunks and light cream.", image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=600&q=80", category: "Cakes", popular: false, special: false, fresh: true },

  // COOKIES
  { id: 17, name: "Chocolate Chip Cookies", price: 60, description: "Crispy edges, soft center, loaded with chocolate.", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80", category: "Cookies", popular: true, special: false, fresh: true },
  { id: 18, name: "Oatmeal Raisin Cookie", price: 55, description: "Chewy, warm spiced cookies with plump raisins.", image: "https://plus.unsplash.com/premium_photo-1670895802275-ed748ced4309?auto=format&fit=crop&w=600&q=80", category: "Cookies", popular: false, special: false, fresh: true },
  { id: 19, name: "Double Choco Chunk", price: 75, description: "Dark chocolate dough with massive milk chocolate chunks.", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80", category: "Cookies", popular: true, special: true, fresh: false },
  { id: 20, name: "Butter Shortbread", price: 40, description: "Classic Scottish style biscuits that melt in the mouth.", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80", category: "Cookies", popular: false, special: false, fresh: false },

  // DRINKS
  { id: 21, name: "Cold Coffee Blast", price: 110, description: "Thick, creamy cold coffee blended with ice cream.", image: "https://plus.unsplash.com/premium_photo-1677607237294-b041e4b57391?auto=format&fit=crop&w=600&q=80", category: "Drinks", popular: true, special: false, fresh: false },
  { id: 22, name: "Fresh Strawberry Shake", price: 130, description: "Made with real strawberries and rich vanilla bean ice cream.", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80", category: "Drinks", popular: false, special: true, fresh: false },
  { id: 23, name: "Hot Hot Chocolate", price: 140, description: "Pure melted cocoa served thick and warm with marshmallows.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80", category: "Drinks", popular: true, special: false, fresh: false },
  { id: 24, name: "Classic Lemon Iced Tea", price: 90, description: "Refreshing brewed tea with fresh lemon and mint.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80", category: "Drinks", popular: false, special: false, fresh: true }
];