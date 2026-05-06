# 🍔 Food Store – Parcial 1 Programación III

Aplicación frontend de tienda de comida desarrollada con **HTML5, CSS3, TypeScript y Vite**.

## Funcionalidades implementadas

- ✅ **Login con selección de rol** (Admin / Cliente) – cualquier email y contraseña son válidos
- ✅ **Registro de usuario**
- ✅ **Catálogo de productos** con renderizado dinámico
- ✅ **Búsqueda por nombre** en tiempo real
- ✅ **Filtrado por categoría** desde el menú lateral
- ✅ **Carrito de compras** con persistencia en `localStorage`
- ✅ **Vista del carrito** con nombre, precio y cantidad por producto
- ✅ **Total de compra** calculado automáticamente
- ✅ **Panel de administración** con estadísticas del catálogo
- ✅ **Protección de rutas** – redirige a login si no hay sesión activa

## Cómo ejecutar

```bash
# 1. Clonar o descomprimir el proyecto
cd proteger_rutas

# 2. Instalar dependencias
pnpm install
# o: npm install

# 3. Levantar servidor de desarrollo
pnpm dev
# o: npm run dev
```

El servidor estará disponible en **http://localhost:5173**

## Estructura del proyecto

```
src/
├── data/data.ts          ← Productos y categorías
├── types/
│   ├── product.ts        ← Interfaces Product y CartItem
│   └── category.ts       ← Interface ICategory
├── utils/
│   ├── auth.ts           ← Login, logout, getUser
│   └── cart.ts           ← addToCart, removeFromCart, getTotal...
└── pages/
    ├── auth/login/       ← Página de login
    ├── auth/registro/    ← Página de registro
    ├── admin/home/       ← Panel de administración
    └── store/
        ├── home/         ← Catálogo con búsqueda y filtros
        └── cart/         ← Vista del carrito
```

## Tecnologías usadas

- HTML5 · CSS3 (variables, grid, flexbox)
- TypeScript
- Vite
- localStorage para persistencia

## Autor

**Diego Cornejo** – UTN Programación III – 2026
