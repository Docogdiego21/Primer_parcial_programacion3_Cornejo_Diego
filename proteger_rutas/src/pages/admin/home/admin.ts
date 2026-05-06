import { requireAuth, logout } from "../../../utils/auth";
import { PRODUCTS, getCategories } from "../../../data/data";

const user = requireAuth("../../auth/login/login.html");

if (user.role !== "admin") {
  window.location.href = "../../store/home/home.html";
  throw new Error("Not admin");
}

// Show user info
(document.getElementById("greeting") as HTMLElement).textContent = `Hola, ${user.email.split("@")[0]} 👋`;
(document.getElementById("user-info") as HTMLElement).textContent = user.email;

// Logout
document.getElementById("btn-logout")!.addEventListener("click", () => {
  logout();
  window.location.href = "../../auth/login/login.html";
});

// Stats
const categories = getCategories();
const statsGrid = document.getElementById("stats-grid")!;
const stats = [
  { icon: "📦", value: PRODUCTS.length, label: "Productos totales" },
  { icon: "🗂️", value: categories.length, label: "Categorías" },
  { icon: "✅", value: PRODUCTS.filter((p) => p.disponible).length, label: "Disponibles" },
  { icon: "📈", value: `$${PRODUCTS.reduce((s, p) => s + p.precio, 0).toLocaleString("es-AR")}`, label: "Valor total catálogo" },
];
statsGrid.innerHTML = stats
  .map(
    (s) => `
  <div class="admin-stat">
    <div class="stat-icon">${s.icon}</div>
    <div class="stat-value">${s.value}</div>
    <div class="stat-label">${s.label}</div>
  </div>`
  )
  .join("");

// Products table
const tbody = document.getElementById("products-body")!;
tbody.innerHTML = PRODUCTS.map(
  (p) => `
  <tr>
    <td><img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='https://via.placeholder.com/48'"/></td>
    <td><strong>${p.nombre}</strong><br/><span style="font-size:.8rem;color:var(--text-muted)">${p.descripcion}</span></td>
    <td>${p.categorias.map((c) => `<span class="badge badge-brand">${c.nombre}</span>`).join(" ")}</td>
    <td><strong>$${p.precio.toLocaleString("es-AR")}</strong></td>
    <td>${p.stock}</td>
    <td><span class="badge ${p.disponible ? "badge-success" : "badge-brand"}">${p.disponible ? "✅ Activo" : "❌ Inactivo"}</span></td>
  </tr>`
).join("");
