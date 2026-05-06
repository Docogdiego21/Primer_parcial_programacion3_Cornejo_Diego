Examen Parcial N°1 Programacion 3

Alumno: Cornejo Diego 
Profesor: 
Tutor: 
Comision:

TECNICATURA UNIVERSITARIA EN PROGRAMACION A DISTANCIA 



🍔 Food Store – Parcial 1 | Programación III
Aplicación web frontend de una tienda de comida desarrollada como primera evaluación de la materia Programación III de la Tecnicatura Universitaria en Programación (UTN).
Descripción
Food Store es una SPA (Single Page Application) construida con HTML5, CSS3, TypeScript y Vite, sin frameworks externos. Permite a los usuarios explorar un catálogo de productos, buscar y filtrar por categoría, y gestionar un carrito de compras con persistencia en localStorage. Cuenta con sistema de autenticación básica y dos roles de usuario: Cliente y Administrador.
Funcionalidades implementadas

🔐 Login con selección de rol (Cliente / Admin)
📝 Registro de usuario
🛍️ Catálogo de productos con renderizado dinámico
🔍 Búsqueda de productos por nombre en tiempo real
🗂️ Filtrado por categoría desde el menú lateral
🛒 Carrito de compras con persistencia en localStorage
➕ Agregar, modificar cantidad y eliminar productos del carrito
💰 Cálculo automático del total de compra
🔧 Panel de administración con estadísticas del catálogo
🔒 Protección de rutas según rol y sesión activa


Instrucciones para ejecutar


bash# Instalar pnpm globalmente (si no lo tenés)
npm install -g pnpm
Pasos
bash# 1. Clonar el repositorio
git clone https://github.com/Docogdiego21/Primer_parcial_programacion3_Cornejo_Diego
cd proteger_rutas

# 2. Instalar dependencias
pnpm install
# o con npm:
npm install

# 3. Levantar el servidor de desarrollo
pnpm dev
# o con npm:
npm run dev
4. Abrir en el navegador
http://localhost:5173
Esto redirige automáticamente a la pantalla de login.

💡 Cualquier correo y contraseña son válidos para ingresar. Seleccioná el rol deseado antes de hacer clic en "Ingresar".


Estructura del proyecto
src/
├── data/
│   └── data.ts              ← Productos y categorías (datos locales)
├── types/
│   ├── product.ts           ← Interfaces Product y CartItem
│   └── category.ts          ← Interface ICategory
├── utils/
│   ├── auth.ts              ← Login, logout, getUser, requireAuth
│   └── cart.ts              ← Lógica completa del carrito
└── pages/
    ├── auth/
    │   ├── login/           ← Página de inicio de sesión
    │   └── registro/        ← Página de registro
    ├── admin/
    │   └── home/            ← Panel de administración
    └── store/
        ├── home/            ← Catálogo con búsqueda y filtros
        └── cart/            ← Vista del carrito de compras

Tecnologías utilizadas
Tecnología Uso HTML5 Estructura de las páginas CSS3 Estilos, variables, grid y flexbox TypeScript Lógica e interfaces tipadas ViteBundler y servidor de desarrollo localStorage Persistencia del carrito y sesión

Autor
Diego Cornejo – UTN Programación III – 2026
