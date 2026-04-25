const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Smartphone", price: 20000, category: "Electronics" },
  { id: 3, name: "Headphones", price: 2000, category: "Electronics" },
  { id: 4, name: "Smart Watch", price: 3000, category: "Electronics" },
  { id: 5, name: "Camera", price: 25000, category: "Electronics" },

  { id: 6, name: "T-Shirt", price: 800, category: "Clothing" },
  { id: 7, name: "Jeans", price: 1500, category: "Clothing" },
  { id: 8, name: "Jacket", price: 2500, category: "Clothing" },
  { id: 9, name: "Shoes", price: 2000, category: "Clothing" },
  { id: 10, name: "Cap", price: 500, category: "Clothing" },

  { id: 11, name: "Sofa", price: 15000, category: "Furniture" },
  { id: 12, name: "Chair", price: 2000, category: "Furniture" },
  { id: 13, name: "Table", price: 5000, category: "Furniture" },
  { id: 14, name: "Bed", price: 20000, category: "Furniture" },
  { id: 15, name: "Cupboard", price: 12000, category: "Furniture" }
];

let cart = [];

// DISPLAY PRODUCTS
function displayProducts(list) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// ADD TO CART
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// UPDATE CART
function updateCart() {
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price;
    cartDiv.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
  });

  document.getElementById("total").innerText = total;
}

// SEARCH
function searchProduct() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(filtered);
}

// CATEGORY FILTER
function filterCategory(category) {
  if (category === "All") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// CHECKOUT
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
  } else {
    alert("Order placed successfully!");
    cart = [];
    updateCart();
  }
}

// INITIAL LOAD
displayProducts(products);