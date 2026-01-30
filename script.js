let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  document.getElementById("cart-count").textContent = cart.length;
  alert("Added to cart!");
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("active");
  renderCart();
}

function renderCart() {
  const items = document.getElementById("cart-items");
  const total = document.getElementById("cart-total");
  items.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    items.innerHTML += `<p>${item.name} — ₹${item.price}</p>`;
    sum += item.price;
  });

  total.textContent = "Total: ₹" + sum;
}

function placeOrder() {
  if (cart.length === 0) return alert("Cart is empty!");
  alert("🎉 Order Placed Successfully!");
  cart = [];
  document.getElementById("cart-count").textContent = 0;
  toggleCart();
}
