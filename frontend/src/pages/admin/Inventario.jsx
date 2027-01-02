import "./Inventario.css";
import { useState, useEffect, useRef } from "react";
import Searchbar from "../../componentes/admin/Searchbar";
import DataTable from "../../componentes/admin/DataTable";
import Pagination from "../../componentes/admin/Pagination";

const productosIniciales = [
  {
    idProducto: 1,
    nombre: "Pizza Margarita",
    descripcion:
      "Pizza clásica con salsa de tomate, mozzarella y albahaca fresca.",
    precio: 8500,
    categoria: "Pizzas",
    subcategoria: "Tradicionales",
    estado: "Activo",
  },
  {
    idProducto: 2,
    nombre: "Pizza Napolitana",
    descripcion: "Pizza con mozzarella, rodajas de tomate y ajo.",
    precio: 9500,
    categoria: "Pizzas",
    subcategoria: "Tradicionales",
    estado: "Activo",
  },
  {
    idProducto: 3,
    nombre: "Pizza Cuatro Quesos",
    descripcion: "Pizza elaborada con una combinación de cuatro quesos.",
    precio: 11500,
    categoria: "Pizzas",
    subcategoria: "Especiales",
    estado: "Activo",
  },
  {
    idProducto: 4,
    nombre: "Hamburguesa Clásica",
    descripcion: "Hamburguesa con carne, lechuga, tomate y queso.",
    precio: 7800,
    categoria: "Hamburguesas",
    subcategoria: "Clásicas",
    estado: "Activo",
  },
  {
    idProducto: 5,
    nombre: "Hamburguesa Doble",
    descripcion: "Doble medallón de carne, doble queso y aderezos.",
    precio: 10500,
    categoria: "Hamburguesas",
    subcategoria: "Especiales",
    estado: "Activo",
  },
  {
    idProducto: 6,
    nombre: "Milanesa con Papas",
    descripcion: "Milanesa de carne acompañada de papas fritas.",
    precio: 9200,
    categoria: "Minutas",
    subcategoria: "Milanesas",
    estado: "Activo",
  },
  {
    idProducto: 7,
    nombre: "Papas Fritas",
    descripcion: "Porción de papas fritas crocantes.",
    precio: 4500,
    categoria: "Acompañamientos",
    subcategoria: "Papas",
    estado: "Activo",
  },
  {
    idProducto: 8,
    nombre: "Empanada de Carne",
    descripcion: "Empanada casera rellena de carne condimentada.",
    precio: 1800,
    categoria: "Empanadas",
    subcategoria: "Carne",
    estado: "Activo",
  },
  {
    idProducto: 9,
    nombre: "Empanada de Jamón y Queso",
    descripcion: "Empanada rellena de jamón y queso.",
    precio: 1800,
    categoria: "Empanadas",
    subcategoria: "Jamón y queso",
    estado: "Inactivo",
  },
  {
    idProducto: 10,
    nombre: "Limonada",
    descripcion: "Limonada natural preparada con limón y menta.",
    precio: 3200,
    categoria: "Bebidas",
    subcategoria: "Sin alcohol",
    estado: "Activo",
  },
];

function Inventario() {
  useState[(modalAbierto, setModalAbierto)] = useState(false);
  const [productos] = useState(productosIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const [productosPorPagina, setProductosPorPagina] = useState(10);

  const tablaRef = useRef(null);

  return <h2>inventario del admin</h2>;
}

export default Inventario;
