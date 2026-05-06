import type { Product } from "../types/product";
import type { ICategory } from "../types/category";

const categorias: ICategory[] = [
  { id: 1, eliminado: false, createdAt: "2024-01-15", nombre: "Pizzas", descripcion: "Pizzas artesanales" },
  { id: 2, eliminado: false, createdAt: "2024-01-15", nombre: "Hamburguesas", descripcion: "Hamburguesas gourmet" },
  { id: 3, eliminado: false, createdAt: "2024-01-16", nombre: "Bebidas", descripcion: "Bebidas frías" },
  { id: 4, eliminado: false, createdAt: "2024-01-16", nombre: "Postres", descripcion: "Postres dulces" },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    eliminado: false,
    createdAt: "2024-02-01",
    nombre: "Pizza Muzzarella",
    precio: 4500,
    descripcion: "Clásica con muzza",
    stock: 20,
    imagen: "https://storage.googleapis.com/fitia_recipe_images/GR-R-V-00001657%2Fv4%2Frect.jpeg",
    disponible: true,
    categorias: [categorias[0]],
  },
  {
    id: 2,
    eliminado: false,
    createdAt: "2024-02-01",
    nombre: "Pizza Napolitana",
    precio: 5200,
    descripcion: "Tomate y albahaca",
    stock: 15,
    imagen: "https://assets.tmecosys.com/image/upload/t_web_rdp_recipe_584x480/img/recipe/ras/Assets/48a49653c8716457eb0b2f7eb3c7d74c/Derivates/8d83d9ed4567fa15456d8eec7557e60006a15576.jpg",
    disponible: true,
    categorias: [categorias[0]],
  },
  {
    id: 3,
    eliminado: false,
    createdAt: "2024-02-02",
    nombre: "Hamburguesa Clásica",
    precio: 3800,
    descripcion: "Carne, lechuga y tomate",
    stock: 30,
    imagen: "https://imag.bonviveur.com/hamburguesa-clasica.jpg",
    disponible: true,
    categorias: [categorias[1]],
  },
  {
    id: 4,
    eliminado: false,
    createdAt: "2024-02-03",
    nombre: "Hamburguesa BBQ Bacon",
    precio: 5100,
    descripcion: "Con bacon y BBQ",
    stock: 25,
    imagen: "https://www.shutterstock.com/image-photo/beef-burger-bbq-sauce-bacon-600nw-2471612047.jpg",
    disponible: true,
    categorias: [categorias[1]],
  },
  {
    id: 5,
    eliminado: false,
    createdAt: "2024-02-04",
    nombre: "Coca-Cola 500ml",
    precio: 1200,
    descripcion: "Bebida fría",
    stock: 100,
    imagen: "https://www.casa-segal.com/wp-content/uploads/2020/03/coca-cola-500cc-almacen-gaseosas-casa-segal-mendoza.jpg",
    disponible: true,
    categorias: [categorias[2]],
  },
  {
    id: 6,
    eliminado: false,
    createdAt: "2024-02-05",
    nombre: "Torta Rogel",
    precio: 3500,
    descripcion: "Dulce de leche",
    stock: 12,
    imagen: "https://www.clarin.com/2020/08/27/PKMxPZps0_1200x630__1.jpg",
    disponible: true,
    categorias: [categorias[3]],
  },
];

export function getCategories(): ICategory[] {
  return categorias.filter((c) => !c.eliminado);
}