# Cravory - Restaurant Menu Display API

## About the Restaurant
Cravory is a cozy pizza and Italian fusion place serving handcrafted pizzas, fresh appetizers and delectable desserts.

## Project Description
A simple Node.js + Express API that serves a restaurant menu and a small frontend page to browse it.
Technologies: Node.js, Express.js, HTML, CSS, JavaScript (fetch).

## Menu Categories Available
- Appetizer
- Main Course
- Dessert

## Project Structure
restaurant-menu-api/
├─ public/
│ ├─ index.html
│ ├─ styles.css
│ └─ app.js
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md


## API Documentation

### GET /menu
- **Method:** GET
- **Description:** Returns all menu items.
- **Sample response:** `[{ "id": 1, "name": "Margherita Pizza", ... }]`

### GET /menu/vegetarian
- **Method:** GET
- **Description:** Returns only vegetarian items.
- **Sample response:** `[{ "id": 1, "name": "Margherita Pizza", ... }]`

### GET /menu/categories
- **Method:** GET
- **Description:** Returns unique categories and item count.
- **Sample response:**
```json
{
  "categories": [
    { "name": "Appetizer", "itemCount": 2 },
    { "name": "Main Course", "itemCount": 3 }
  ]
}
