// Turns a number like 20000 into "LKR 20,000
function formatPrice(amount) {
  return "LKR " + amount.toLocaleString("en-US");
}

// Builds the HTML for one product card
function productCard(product) {
  const stock = product.available
    ? '<span class="stock in">Available</span>'
    : '<span class="stock out">Out of stock</span>';

  return `
    <div class="product-card">
      <img src="${product.images[0]}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="summary">${product.summary}</p>
      <p class="price">${formatPrice(product.price)}</p>
      ${stock}
    </div>
  `;
}

// Puts cards for a list of products into the box with this id (if the page has it)
function fill(id, items) {
  const box = document.getElementById(id);
  if (box) box.innerHTML = items.map(productCard).join("");
}

// 1. Fetch products.json  2. Fill whichever boxes this page has
fetch("products.json")
  .then(response => response.json())
  .then(products => {
    fill("product-list", products);                          // Shop: all products
    fill("featured-list", products.filter(p => p.featured)); // Home: Featured
    fill("new-list", products.filter(p => p.new));           // Home: New arrivals
  });