import type { CartItem, Product } from "../types/product";

const CART_KEY = "fs_cart";

export function getCart(): CartItem[] {
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(product: Product): void {
  const cart = getCart();
  const existing = cart.find((i) => i.product.id === product.id);
  if (existing) {
    existing.cantidad += 1;
  } else {
    cart.push({ product, cantidad: 1 });
  }
  saveCart(cart);
}

export function removeFromCart(productId: number): void {
  const cart = getCart().filter((i) => i.product.id !== productId);
  saveCart(cart);
}

export function updateQuantity(productId: number, cantidad: number): void {
  if (cantidad <= 0) {
    removeFromCart(productId);
    return;
  }
  const cart = getCart();
  const item = cart.find((i) => i.product.id === productId);
  if (item) {
    item.cantidad = cantidad;
    saveCart(cart);
  }
}

export function clearCart(): void {
  localStorage.removeItem(CART_KEY);
}

export function getCartTotal(): number {
  return getCart().reduce((sum, i) => sum + i.product.precio * i.cantidad, 0);
}

export function getCartCount(): number {
  return getCart().reduce((sum, i) => sum + i.cantidad, 0);
}
