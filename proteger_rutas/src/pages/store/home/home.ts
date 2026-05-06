import { requireAuth, logout } from "../../../utils/auth";
import { PRODUCTS, getCategories } from "../../../data/data";
import { addToCart, getCartCount } from "../../../utils/cart";
import type { Product } from "../../../types/product";

const user = requireAuth("../../auth/login/login.html");

// Greeting
const greeting = document.getElementById("user-greeting")!;
greeting.textContent = `Hola, ${user.email.split("@")[0]}`;

// Logout
document.getElementById("btn-logout")!.addEventListener("click", () => {
  logout();
  window.location.href = "../../auth/login/login.html";
});

// Cart count
function updateCartBadge() {
  const badge = document.getElementById("cart-count")!;
  const count = getCartCount();
  badge.textContent = String(count);
  badge.style.display = count > 0 ? "flex" : "none";
}
updateCartBadge();

// Toast
function showToast(msg: string, type: "success" | "error" = "success") {
  const container = document.getElementById("toasts")!;
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}

// State
let activeCategory: number | null = null;
let searchQuery = "";

// Render categories
const categories = getCategories();
const catList = document.getElementById("categories-list")!;

function renderCategories() {
  const allBtn = document.createElement("button");
  allBtn.className = `cat-btn ${activeCategory === null ? "active" : ""}`;
  allBtn.textContent = "🍽️ Todos";
  allBtn.addEventListener("click", () => { activeCategory = null; renderCategories(); renderProducts(); });
  catList.innerHTML = "";
  catList.appendChild(allBtn);

  const emojis: Record<string, string> = { Pizzas: "🍕", Hamburguesas: "🍔", Bebidas: "🥤", Postres: "🍰" };
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `cat-btn ${activeCategory === cat.id ? "active" : ""}`;
    btn.textContent = `${emojis[cat.nombre] || "🍴"} ${cat.nombre}`;
    btn.addEventListener("click", () => {
      activeCategory = cat.id;
      renderCategories();
      renderProducts();
    });
    catList.appendChild(btn);
  });
}

// Render products
function getFiltered(): Product[] {
  let list = PRODUCTS.filter((p) => !p.eliminado && p.disponible);
  if (activeCategory !== null) {
    list = list.filter((p) => p.categorias.some((c) => c.id === activeCategory));
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter((p) => p.nombre.toLowerCase().includes(q));
  }
  return list;
}

function renderProducts() {
  const grid = document.getElementById("products-grid")!;
  const noResults = document.getElementById("no-results")!;
  const countEl = document.getElementById("results-count")!;
  const filtered = getFiltered();

  countEl.textContent = `${filtered.length} producto${filtered.length !== 1 ? "s" : ""} encontrado${filtered.length !== 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.style.display = "block";
    return;
  }
  noResults.style.display = "none";

  grid.innerHTML = filtered
    .map(
      (p) => `
    <div class="product-card">
      <img class="product-img" src="${p.imagen}" alt="${p.nombre}" onerror="this.src='https://via.placeholder.com/220x160?text=Sin+imagen'"/>
      <div class="product-body">
        <div class="product-name">${p.nombre}</div>
        <div class="product-desc">${p.descripcion}</div>
        <div style="margin-bottom:.5rem">${p.categorias.map((c) => `<span class="badge badge-brand">${c.nombre}</span>`).join(" ")}</div>
        <div class="product-footer">
          <span class="product-price">$${p.precio.toLocaleString("es-AR")}</span>
          <button class="add-btn" data-id="${p.id}">+ Agregar</button>
        </div>
      </div>
    </div>`
    )
    .join("");

  grid.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number((btn as HTMLElement).dataset.id);
      const product = PRODUCTS.find((p) => p.id === id)!;
      addToCart(product);
      updateCartBadge();
      showToast(`✅ ${product.nombre} agregado al carrito`, "success");
    });
  });
}

// Search
document.getElementById("search-input")!.addEventListener("input", (e) => {
  searchQuery = (e.target as HTMLInputElement).value.trim();
  renderProducts();
});

// Init
renderCategories();
renderProducts();
