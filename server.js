// server.js
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// In-memory menu data (>=6 items, >=3 categories, veg + non-veg)
const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato, basil and mozzarella."
  },
  {
    id: 2,
    name: "Chicken Supreme Pizza",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Loaded with spicy chicken, onions and bell peppers."
  },
  {
    id: 3,
    name: "Garlic Breadsticks",
    category: "Appetizer",
    price: 120,
    isVegetarian: true,
    description: "Oven-baked breadsticks brushed with garlic butter."
  },
  {
    id: 4,
    name: "Caesar Salad",
    category: "Appetizer",
    price: 220,
    isVegetarian: true,
    description: "Crisp romaine, parmesan, croutons & Caesar dressing."
  },
  {
    id: 5,
    name: "Tiramisu",
    category: "Dessert",
    price: 180,
    isVegetarian: true,
    description: "Coffee-flavored Italian dessert with mascarpone."
  },
  {
    id: 6,
    name: "Pepperoni Calzone",
    category: "Main Course",
    price: 390,
    isVegetarian: false,
    description: "Folded pizza stuffed with pepperoni and cheese."
  }
];

// Serve static frontend files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// GET /menu — return all menu items
app.get("/menu", (req, res) => {
  res.json(menu);
});

// GET /menu/vegetarian — return only vegetarian items
app.get("/menu/vegetarian", (req, res) => {
  const vegItems = menu.filter(item => item.isVegetarian);
  res.json(vegItems);
});

// GET /menu/categories — unique categories with itemCount
app.get("/menu/categories", (req, res) => {
  const counts = menu.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.entries(counts).map(([name, itemCount]) => ({ name, itemCount }));
  res.json({ categories });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
