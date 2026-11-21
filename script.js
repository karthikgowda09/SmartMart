const products = [
  { id: 1, name: "Relaxed Linen Shirt", category: "women", price: 680, image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=700&q=85", color: "Sand", badge: "New" },
  { id: 2, name: "Classic Tailored Blazer", category: "women", price: 1280, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85", color: "Camel", badge: "Best seller" },
  { id: 3, name: "Essential Cotton Tee", category: "men", price: 420, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85", color: "Ivory" },
  { id: 4, name: "Textured Knit Cardigan", category: "women", price: 980, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=85", color: "Cream", badge: "New" },
  { id: 5, name: "Modern Overshirt", category: "men", price: 1100, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85", color: "Stone" },
  { id: 6, name: "Leather Shoulder Bag", category: "accessories", price: 1450, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85", color: "Tan", badge: "Limited" },
  { id: 7, name: "Minimal Leather Watch", category: "accessories", price: 860, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85", color: "Black" },
  { id: 8, name: "Wide Leg Trousers", category: "women", price: 920, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=85", color: "Oat" }
];

let cart = JSON.parse(localStorage.getItem("velouraCart") || "[]");
const grid = document.getElementById("productGrid");
const formatINR = value => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(value);

function renderProducts(filter = "all") {
  const visible = filter === "all" ? products : products.filter(p => p.category === filter);
  grid.innerHTML = visible.map(p => `
    <article class="product-card" data-category="${p.category}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="wishlist" aria-label="Add ${p.name} to wishlist">♡</button>
        <button class="quick-add" data-id="${p.id}">QUICK ADD</button>
      </div>
      <div class="product-info">
        <div><h3>${p.name}</h3><p>${p.color}</p></div>
        <strong>${formatINR(p.price)}</strong>
      </div>
    </article>
  `).join("");
}

renderProducts();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

const cartDrawer = document.getElementById("cartDrawer");
const pageOverlay = document.getElementById("pageOverlay");

function openCart() {
  cartDrawer.classList.add("open");
  pageOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  pageOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  localStorage.setItem("velouraCart", JSON.stringify(cart));
  document.getElementById("cartCount").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartSubtotal").textContent = formatINR(subtotal);
  document.getElementById("checkoutTotal").textContent = formatINR(subtotal);
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is empty.</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>${formatINR(item.price)}</p>
        <div class="cart-quantity">
          <button class="qty-button" data-action="decrease" data-index="${index}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button class="qty-button" data-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="cart-remove" data-index="${index}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
}

renderCart();

grid.addEventListener("click", event => {
  if (event.target.classList.contains("quick-add")) {
    const product = products.find(p => p.id === Number(event.target.dataset.id));
    const existing = cart.find(item => item.id === product.id);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    renderCart();
    openCart();
  }
  if (event.target.classList.contains("wishlist")) {
    event.target.textContent = event.target.textContent === "♡" ? "♥" : "♡";
  }
});

document.getElementById("cartItems").addEventListener("click", event => {
  if (event.target.classList.contains("cart-remove")) {
    cart.splice(Number(event.target.dataset.index), 1);
    renderCart();
  }
  if (event.target.classList.contains("qty-button")) {
    const index = Number(event.target.dataset.index);
    if (event.target.dataset.action === "increase") cart[index].quantity += 1;
    if (event.target.dataset.action === "decrease") {
      cart[index].quantity -= 1;
      if (cart[index].quantity < 1) cart.splice(index, 1);
    }
    renderCart();
  }
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
pageOverlay.addEventListener("click", closeCart);

const searchOverlay = document.getElementById("searchOverlay");
document.getElementById("searchButton").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  searchOverlay.querySelector("input").focus();
});
document.getElementById("closeSearch").addEventListener("click", () => {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const query = event.currentTarget.querySelector("input").value.trim().toLowerCase();
  if (!query) return;
  const matches = products.filter(product =>
    `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(query)
  );
  grid.innerHTML = matches.length ? matches.map(p => `
    <article class="product-card" data-category="${p.category}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="wishlist" aria-label="Add ${p.name} to wishlist">♡</button>
        <button class="quick-add" data-id="${p.id}">QUICK ADD</button>
      </div>
      <div class="product-info">
        <div><h3>${p.name}</h3><p>${p.color}</p></div>
        <strong>${formatINR(p.price)}</strong>
      </div>
    </article>
  `).join("") : '<p>No products found.</p>';
  searchOverlay.classList.remove("open");
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".cart-footer .button").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  document.getElementById("checkoutModal").classList.add("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "false");
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelector(".announcement button").addEventListener("click", event => {
  event.currentTarget.parentElement.remove();
});

const accountModal = document.getElementById("accountModal");
document.getElementById("accountButton").addEventListener("click", () => {
  accountModal.classList.add("open");
  accountModal.setAttribute("aria-hidden", "false");
});
document.getElementById("closeAccount").addEventListener("click", () => {
  accountModal.classList.remove("open");
  accountModal.setAttribute("aria-hidden", "true");
});
document.getElementById("showRegister").addEventListener("click", () => {
  document.getElementById("loginPanel").hidden = true;
  document.getElementById("registerPanel").hidden = false;
});
document.getElementById("showLogin").addEventListener("click", () => {
  document.getElementById("registerPanel").hidden = true;
  document.getElementById("loginPanel").hidden = false;
});

document.getElementById("registerForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  localStorage.setItem("velouraUser", JSON.stringify(data));
  alert("Account created successfully.");
  document.getElementById("registerPanel").hidden = true;
  document.getElementById("loginPanel").hidden = false;
});
document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const user = JSON.parse(localStorage.getItem("velouraUser") || "null");
  if (!user || user.email !== data.email || user.password !== data.password) {
    alert("Invalid email or password.");
    return;
  }
  accountModal.classList.remove("open");
  document.getElementById("accountButton").setAttribute("aria-label", `Logged in as ${user.name}`);
  alert(`Welcome back, ${user.name}!`);
});

document.getElementById("closeCheckout").addEventListener("click", () => {
  document.getElementById("checkoutModal").classList.remove("open");
  document.getElementById("checkoutModal").setAttribute("aria-hidden", "true");
});
document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const order = {
    id: Date.now(),
    customer: data,
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    status: "Pending",
    date: new Date().toISOString()
  };
  const orders = JSON.parse(localStorage.getItem("velouraOrders") || "[]");
  orders.push(order);
  localStorage.setItem("velouraOrders", JSON.stringify(orders));
  cart = [];
  renderCart();
  event.currentTarget.reset();
  document.getElementById("checkoutModal").classList.remove("open");
  alert(`Order ${order.id} placed successfully.`);
});

