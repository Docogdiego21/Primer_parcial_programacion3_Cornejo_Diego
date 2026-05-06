import { requireAuth, logout } from "../../../utils/auth";
import { getCart, updateQuantity, removeFromCart, clearCart, getCartTotal } from "../../../utils/cart";

requireAuth("../../auth/login/login.html");

document.getElementById("btn-logout")!.addEventListener("click", () => {
  logout();
  window.location.href = "../../auth/login/login.html";
});

function showToast(msg: string, type: "success" | "error" = "success") {
  const container = document.getElementById("toasts")!;
  const t = document.createElement("div");
  t.className = `toast ${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}

function fmt(n: number) {
  return `$${n.toLocaleString("es-AR")}`;
}

function render() {
  const cart = getCart();
  const emptyEl = document.getElementById("empty-cart")!;
  const layoutEl = document.getElementById("cart-layout")!;
  const itemsEl = document.getElementById("cart-items")!;
  const summaryEl = document.getElementById("summary-rows")!;
  const totalEl = document.getElementById("total-amount")!;

  if (cart.length === 0) {
    emptyEl.style.display = "flex";
    emptyEl.style.flexDirection = "column";
    emptyEl.style.alignItems = "center";
    layoutEl.style.display = "none";
    return;
  }

  emptyEl.style.display = "none";
  layoutEl.style.display = "grid";

  itemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.product.id}">
      <img src="${item.product.imagen}" alt="${item.product.nombre}" onerror="this.src='https://via.placeholder.com/64'"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.product.nombre}</div>
        <div class="cart-item-price">${fmt(item.product.precio)} c/u</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-action="dec" data-id="${item.product.id}">−</button>
        <span class="qty-value">${item.cantidad}</span>
        <button class="qty-btn" data-action="inc" data-id="${item.product.id}">+</button>
      </div>
      <div class="item-subtotal">${fmt(item.product.precio * item.cantidad)}</div>
      <button class="remove-btn" data-action="remove" data-id="${item.product.id}" title="Eliminar">✕</button>
    </div>`
    )
    .join("");

  summaryEl.innerHTML = cart
    .map(
      (item) => `
    <div class="summary-row">
      <span>${item.product.nombre} x${item.cantidad}</span>
      <span>${fmt(item.product.precio * item.cantidad)}</span>
    </div>`
    )
    .join("");

  totalEl.textContent = fmt(getCartTotal());

  // Qty & remove events
  itemsEl.querySelectorAll("[data-action]").forEach((el) => {
    el.addEventListener("click", () => {
      const action = (el as HTMLElement).dataset.action!;
      const id = Number((el as HTMLElement).dataset.id);
      const item = cart.find((i) => i.product.id === id);
      if (!item) return;
      if (action === "inc") updateQuantity(id, item.cantidad + 1);
      else if (action === "dec") updateQuantity(id, item.cantidad - 1);
      else if (action === "remove") { removeFromCart(id); showToast("Producto eliminado", "error"); }
      render();
    });
  });
}

document.getElementById("btn-clear")!.addEventListener("click", () => {
  if (confirm("¿Vaciar el carrito?")) {
    clearCart();
    render();
    showToast("Carrito vaciado");
  }
});

document.getElementById("btn-checkout")!.addEventListener("click", () => {
  showToast("🎉 ¡Pedido confirmado! Gracias por tu compra.", "success");
  setTimeout(() => {
    clearCart();
    render();
  }, 1500);
});

render();
