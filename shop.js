// Turns a number like 20000 into "LKR 20,000"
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

// 1. Fetch products.json  2. Build a card for each product  3. Put them on the page
fetch("products.json")
  .then(response => response.json())
  .then(products => {
    const list = document.getElementById("product-list");
    list.innerHTML = products.map(productCard).join("");
  });
