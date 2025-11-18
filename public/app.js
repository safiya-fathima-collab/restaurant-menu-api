// public/app.js
const output = document.getElementById("output");
const btnFull = document.getElementById("btn-full");
const btnVeg = document.getElementById("btn-veg");
const btnCats = document.getElementById("btn-cats");

btnFull.addEventListener("click", () => fetchAndRender("/menu", renderMenu));
btnVeg.addEventListener("click", () => fetchAndRender("/menu/vegetarian", renderMenu));
btnCats.addEventListener("click", () => fetchAndRender("/menu/categories", renderCategories));

async function fetchAndRender(url, renderer) {
  output.innerHTML = "<p>Loading...</p>";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderer(data);
  } catch (err) {
    output.innerHTML = `<p style="color: red">Error: ${err.message}</p>`;
  }
}

function renderMenu(items) {
  if (!Array.isArray(items)) {
    output.innerHTML = "<p>No menu items found.</p>";
    return;
  }

  const grid = document.createElement("div");
  grid.className = "menu-grid";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.name;
    card.appendChild(title);

    if (item.isVegetarian) {
      const vegBadge = document.createElement("span");
      vegBadge.className = "badge-veg";
      vegBadge.textContent = "Veg";
      title.appendChild(vegBadge);
    }

    const cat = document.createElement("div");
    cat.className = "category";
    cat.textContent = item.category;
    card.appendChild(cat);

    const desc = document.createElement("p");
    desc.textContent = item.description;
    card.appendChild(desc);

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = `₹ ${item.price}`;
    card.appendChild(price);

    grid.appendChild(card);
  });

  output.innerHTML = "";
  output.appendChild(grid);
}

function renderCategories(data) {
  if (!data || !Array.isArray(data.categories)) {
    output.innerHTML = "<p>No categories found.</p>";
    return;
  }
  const list = document.createElement("div");
  data.categories.forEach(c => {
    const item = document.createElement("div");
    item.className = "category-item";
    item.innerHTML = `<strong>${c.name}</strong><span>${c.itemCount} item(s)</span>`;
    list.appendChild(item);
  });
  output.innerHTML = "";
  output.appendChild(list);
}
