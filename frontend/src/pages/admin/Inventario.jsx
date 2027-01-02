import "./Inventario.css";
import { useState, useEffect, useRef, useMemo } from "react";

import Searchbar from "../../componentes/admin/Searchbar";
import Combobox from "../../componentes/comun/Combobox";
import DataTable from "../../componentes/admin/DataTable";
import Pagination from "../../componentes/admin/Pagination";
import ProductoModal from "../../componentes/admin/Productomodal";

// ========================================
// PRODUCTOS DE PRUEBA
// ========================================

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
    imagenes: [],
  },
  {
    idProducto: 2,
    nombre: "Pizza Napolitana",
    descripcion: "Pizza con mozzarella, rodajas de tomate y ajo.",
    precio: 9500,
    categoria: "Pizzas",
    subcategoria: "Tradicionales",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 3,
    nombre: "Pizza Cuatro Quesos",
    descripcion: "Pizza elaborada con una combinación de cuatro quesos.",
    precio: 11500,
    categoria: "Pizzas",
    subcategoria: "Especiales",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 4,
    nombre: "Hamburguesa Clásica",
    descripcion: "Hamburguesa con carne, lechuga, tomate y queso.",
    precio: 7800,
    categoria: "Hamburguesas",
    subcategoria: "Clásicas",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 5,
    nombre: "Hamburguesa Doble",
    descripcion: "Doble medallón de carne, doble queso y aderezos.",
    precio: 10500,
    categoria: "Hamburguesas",
    subcategoria: "Especiales",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 6,
    nombre: "Milanesa con Papas",
    descripcion: "Milanesa de carne acompañada de papas fritas.",
    precio: 9200,
    categoria: "Minutas",
    subcategoria: "Milanesas",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 7,
    nombre: "Papas Fritas",
    descripcion: "Porción de papas fritas crocantes.",
    precio: 4500,
    categoria: "Acompañamientos",
    subcategoria: "Papas",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 8,
    nombre: "Empanada de Carne",
    descripcion: "Empanada casera rellena de carne condimentada.",
    precio: 1800,
    categoria: "Empanadas",
    subcategoria: "Carne",
    estado: "Activo",
    imagenes: [],
  },
  {
    idProducto: 9,
    nombre: "Empanada de Jamón y Queso",
    descripcion: "Empanada rellena de jamón y queso.",
    precio: 1800,
    categoria: "Empanadas",
    subcategoria: "Jamón y queso",
    estado: "Inactivo",
    imagenes: [],
  },
  {
    idProducto: 10,
    nombre: "Limonada",
    descripcion: "Limonada natural preparada con limón y menta.",
    precio: 3200,
    categoria: "Bebidas",
    subcategoria: "Sin alcohol",
    estado: "Activo",
    imagenes: [],
  },
];

// ========================================
// OPCIONES DE FILTROS
// ========================================

const categorias = [
  { value: "", label: "Todas las categorías" },
  ...[
    "Pizzas",
    "Hamburguesas",
    "Minutas",
    "Acompañamientos",
    "Empanadas",
    "Bebidas",
  ].map((nombre) => ({
    value: nombre,
    label: nombre,
  })),
];

const categoriasModal = categorias.filter((categoria) => categoria.value);

// ========================================
// COMPONENTE TARJETA DE PRODUCTO
// ========================================

function ProductoCard({ producto, onView, onEdit, onDelete, formatearPrecio }) {
  const imagen = producto.imagenes?.[0]?.url;

  return (
    <article className="inventory-product-card">
      {/* INFORMACIÓN PRINCIPAL */}

      <div className="inventory-product-main">
        {imagen ? (
          <img
            className="inventory-product-image"
            src={imagen}
            alt={producto.nombre}
          />
        ) : (
          <div className="inventory-product-image inventory-product-image-empty">
            <i className="bi bi-image"></i>
          </div>
        )}

        <div className="inventory-product-info">
          <h3>{producto.nombre}</h3>

          <p>{producto.descripcion}</p>

          <strong>{formatearPrecio(producto.precio)}</strong>
        </div>
      </div>

      {/* CLASIFICACIÓN */}

      <div className="inventory-product-tags">
        <span className="product-category">{producto.categoria}</span>

        <span className="product-subcategory">{producto.subcategoria}</span>
      </div>

      {/* ACCIONES */}

      <div className="inventory-product-footer">
        <span className="inventory-product-label">Acciones</span>

        <div className="inventory-actions">
          <button
            type="button"
            title="Ver producto"
            aria-label={`Ver ${producto.nombre}`}
            onClick={() => onView(producto)}
          >
            <i className="bi bi-eye"></i>
          </button>

          <button
            type="button"
            title="Editar producto"
            aria-label={`Editar ${producto.nombre}`}
            onClick={() => onEdit(producto)}
          >
            <i className="bi bi-pencil"></i>
          </button>

          <button
            type="button"
            title="Eliminar producto"
            aria-label={`Eliminar ${producto.nombre}`}
            onClick={() => onDelete(producto.idProducto)}
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </article>
  );
}

// ========================================
// COMPONENTE PRINCIPAL
// ========================================

function Inventario() {
  // ========================================
  // ESTADOS
  // ========================================

  const [productos, setProductos] = useState(productosIniciales);

  const [busqueda, setBusqueda] = useState("");

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");

  const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);

  const [productosPorPagina, setProductosPorPagina] = useState(5);

  const [esMovil, setEsMovil] = useState(
    () => window.matchMedia("(max-width: 650px)").matches,
  );

  const [menuAbierto, setMenuAbierto] = useState(false);
  const [modalRapido, setModalRapido] = useState("");

  const [categoriaAbierta, setCategoriaAbierta] = useState(false);
  const [subcategoriaAbierta, setSubcategoriaAbierta] = useState(false);

  const [modalProducto, setModalProducto] = useState({
    abierto: false,
    modo: "crear",
    producto: null,
  });

  const tablaRef = useRef(null);
  const menuRef = useRef(null);

  // ========================================
  // DETECTAR TAMAÑO DE PANTALLA
  // ========================================

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 650px)");

    function actualizarVista(event) {
      setEsMovil(event.matches);
      setPaginaActual(1);
    }

    setEsMovil(mediaQuery.matches);

    mediaQuery.addEventListener("change", actualizarVista);

    return () => {
      mediaQuery.removeEventListener("change", actualizarVista);
    };
  }, []);

  // ========================================
  // MODAL DE PRODUCTO
  // ========================================

  function abrirCrearProducto() {
    setModalProducto({
      abierto: true,
      modo: "crear",
      producto: null,
    });
  }

  function abrirEditarProducto(producto) {
    setModalProducto({
      abierto: true,
      modo: "editar",
      producto,
    });
  }

  function abrirVerProducto(producto) {
    setModalProducto({
      abierto: true,
      modo: "ver",
      producto,
    });
  }

  function cerrarModalProducto() {
    setModalProducto({
      abierto: false,
      modo: "crear",
      producto: null,
    });
  }

  function guardarProducto(datosProducto) {
    if (modalProducto.modo === "crear") {
      const nuevoProducto = {
        ...datosProducto,
        idProducto: Date.now(),
        estado: "Activo",
      };

      setProductos((actuales) => [...actuales, nuevoProducto]);
    } else {
      setProductos((actuales) =>
        actuales.map((producto) =>
          producto.idProducto === modalProducto.producto.idProducto
            ? { ...producto, ...datosProducto }
            : producto,
        ),
      );
    }

    cerrarModalProducto();
  }

  function eliminarProducto(idProducto) {
    const confirmar = window.confirm(
      "¿Estás seguro de que querés eliminar este producto?",
    );

    if (!confirmar) return;

    setProductos((actuales) =>
      actuales.filter((producto) => producto.idProducto !== idProducto),
    );
  }

  // ========================================
  // SUBCATEGORÍAS DISPONIBLES
  // ========================================

  const subcategorias = useMemo(() => {
    const nombres = productos
      .filter(
        (producto) =>
          !categoriaSeleccionada ||
          producto.categoria === categoriaSeleccionada,
      )
      .map((producto) => producto.subcategoria);

    const unicas = [...new Set(nombres)];

    return [
      { value: "", label: "Todas las subcategorías" },
      ...unicas.map((nombre) => ({
        value: nombre,
        label: nombre,
      })),
    ];
  }, [productos, categoriaSeleccionada]);

  const subcategoriasModal = useMemo(() => {
    const nombres = productos.map((producto) => producto.subcategoria);

    const unicas = [...new Set(nombres)];

    return unicas.map((nombre) => ({
      value: nombre,
      label: nombre,
    }));
  }, [productos]);

  // ========================================
  // FILTRADO DE PRODUCTOS
  // ========================================

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();

    return productos.filter((producto) => {
      const coincideNombre = producto.nombre.toLowerCase().includes(termino);

      const coincideCategoria =
        !categoriaSeleccionada || producto.categoria === categoriaSeleccionada;

      const coincideSubcategoria =
        !subcategoriaSeleccionada ||
        producto.subcategoria === subcategoriaSeleccionada;

      return coincideNombre && coincideCategoria && coincideSubcategoria;
    });
  }, [productos, busqueda, categoriaSeleccionada, subcategoriaSeleccionada]);

  // ========================================
  // FORMATO DE PRECIO
  // ========================================

  const formatearPrecio = (precio) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(precio);

  // ========================================
  // AJUSTAR CANTIDAD DE PRODUCTOS
  // ========================================

  useEffect(() => {
    if (esMovil) {
      setProductosPorPagina(4);
      return;
    }

    const contenedor = tablaRef.current;

    if (!contenedor) return;

    const calcularFilas = () => {
      const tabla = contenedor.querySelector("table");
      const encabezado = tabla?.querySelector("thead");
      const primeraFila = tabla?.querySelector("tbody tr");

      if (!encabezado || !primeraFila) return;

      const alturaEncabezado = encabezado.getBoundingClientRect().height;

      const alturaFila = primeraFila.getBoundingClientRect().height;

      if (!alturaFila) return;

      const espacioDisponible = contenedor.clientHeight;

      const filasDisponibles = Math.floor(
        (espacioDisponible - alturaEncabezado - 4) / alturaFila,
      );

      const cantidad = Math.max(1, Math.min(20, filasDisponibles));

      setProductosPorPagina((actual) =>
        actual === cantidad ? actual : cantidad,
      );
    };

    const observer = new ResizeObserver(calcularFilas);

    observer.observe(contenedor);
    calcularFilas();

    return () => observer.disconnect();
  }, [esMovil]);

  // ========================================
  // PAGINACIÓN
  // ========================================

  const totalPaginas = Math.max(
    1,
    Math.ceil(productosFiltrados.length / productosPorPagina),
  );

  const indiceInicial = (paginaActual - 1) * productosPorPagina;

  const productosPaginados = productosFiltrados.slice(
    indiceInicial,
    indiceInicial + productosPorPagina,
  );

  const primerProducto =
    productosFiltrados.length === 0 ? 0 : indiceInicial + 1;

  const ultimoProducto = Math.min(
    indiceInicial + productosPorPagina,
    productosFiltrados.length,
  );

  // ========================================
  // REINICIAR PAGINACIÓN
  // ========================================

  useEffect(() => {
    setPaginaActual(1);
  }, [busqueda, categoriaSeleccionada, subcategoriaSeleccionada]);

  useEffect(() => {
    if (paginaActual > totalPaginas) {
      setPaginaActual(totalPaginas);
    }
  }, [paginaActual, totalPaginas]);

  // ========================================
  // CERRAR MENÚ AL HACER CLIC AFUERA
  // ========================================

  useEffect(() => {
    function cerrarMenu(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAbierto(false);
      }
    }

    document.addEventListener("mousedown", cerrarMenu);

    return () => {
      document.removeEventListener("mousedown", cerrarMenu);
    };
  }, []);

  // ========================================
  // COLUMNAS DE LA TABLA
  // ========================================

  const columnas = [
    {
      accessor: "imagen",
      header: "Imagen",
      render: (producto) =>
        producto.imagenes?.length > 0 ? (
          <img
            className="product-image-placeholder"
            src={producto.imagenes[0].url}
            alt={producto.nombre}
          />
        ) : (
          <div className="product-image-placeholder">
            <i className="bi bi-image" />
          </div>
        ),
    },
    {
      accessor: "nombre",
      header: "Nombre",
      render: (producto) => (
        <div className="product-name-cell">
          <span>{producto.nombre}</span>
          <small>{producto.descripcion}</small>
        </div>
      ),
    },
    {
      accessor: "categoria",
      header: "Categoría",
      render: (producto) => (
        <span className="product-category">{producto.categoria}</span>
      ),
    },
    {
      accessor: "subcategoria",
      header: "Subcategoría",
      render: (producto) => (
        <span className="product-subcategory">{producto.subcategoria}</span>
      ),
    },
    {
      accessor: "precio",
      header: "Precio",
      render: (producto) => (
        <span className="product-price">
          {formatearPrecio(producto.precio)}
        </span>
      ),
    },
    {
      header: "Acciones",
      accessor: "acciones",
      render: (producto) => (
        <div className="inventory-actions">
          <button
            type="button"
            title="Ver producto"
            aria-label={`Ver ${producto.nombre}`}
            onClick={() => abrirVerProducto(producto)}
          >
            <i className="bi bi-eye"></i>
          </button>

          <button
            type="button"
            title="Editar producto"
            aria-label={`Editar ${producto.nombre}`}
            onClick={() => abrirEditarProducto(producto)}
          >
            <i className="bi bi-pencil"></i>
          </button>

          <button
            type="button"
            title="Eliminar producto"
            aria-label={`Eliminar ${producto.nombre}`}
            onClick={() => eliminarProducto(producto.idProducto)}
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      ),
    },
  ];

  // ========================================
  // LIMPIAR FILTROS
  // ========================================

  function limpiarFiltros() {
    setBusqueda("");
    setCategoriaSeleccionada("");
    setSubcategoriaSeleccionada("");
  }

  // ========================================
  // RENDERIZADO
  // ========================================

  return (
    <section className="inventory-page">
      {/* ENCABEZADO */}

      <header className="inventory-header">
        <div className="inventory-title">
          <h1>Inventario</h1>
          <p>Administrá los productos de tu negocio.</p>
        </div>

        <div className="inventory-header-actions">
          <button
            type="button"
            className="btn-add-product"
            onClick={abrirCrearProducto}
          >
            <i className="bi bi-plus-lg" />
            <span>Agregar producto</span>
          </button>

          <div className="inventory-more-container" ref={menuRef}>
            <button
              type="button"
              className="btn-inventory-more"
              aria-label="Más opciones"
              aria-expanded={menuAbierto}
              onClick={() => setMenuAbierto((prev) => !prev)}
            >
              <i className="bi bi-three-dots-vertical" />
            </button>

            {menuAbierto && (
              <div className="inventory-dropdown">
                <button
                  type="button"
                  onClick={() => {
                    setModalRapido("Categorías");
                    setMenuAbierto(false);
                  }}
                >
                  <i className="bi bi-grid" />
                  Categorías
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setModalRapido("Subcategorías");
                    setMenuAbierto(false);
                  }}
                >
                  <i className="bi bi-layers" />
                  Subcategorías
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* TARJETA PRINCIPAL */}

      <section className="inventory-card">
        {/* FILTROS */}

        <div className="inventory-filters">
          <div className="inventory-filter-selects">
            <div className="inventory-filter">
              <Combobox
                options={categorias}
                value={categoriaSeleccionada}
                onChange={(valor) => {
                  setCategoriaSeleccionada(valor);
                  setSubcategoriaSeleccionada("");
                }}
                placeholder="Categoría"
                getOptionValue={(option) => option.value}
                getOptionLabel={(option) => option.label}
                isOpen={categoriaAbierta}
                onOpenChange={(open) => {
                  setCategoriaAbierta(open);
                  setSubcategoriaAbierta(false);
                }}
              />
            </div>

            <div className="inventory-filter">
              <Combobox
                options={subcategorias}
                value={subcategoriaSeleccionada}
                onChange={setSubcategoriaSeleccionada}
                placeholder="Subcategoría"
                getOptionValue={(option) => option.value}
                getOptionLabel={(option) => option.label}
                isOpen={subcategoriaAbierta}
                onOpenChange={(open) => {
                  setSubcategoriaAbierta(open);
                  setCategoriaAbierta(false);
                }}
              />
            </div>
          </div>

          <div className="inventory-search">
            <Searchbar
              value={busqueda}
              onChange={(event) => setBusqueda(event.target.value)}
              placeholder="Buscar por nombre..."
            />
          </div>

          <button
            type="button"
            className="btn-clear-filters"
            onClick={limpiarFiltros}
            title="Limpiar filtros"
          >
            <i className="bi bi-arrow-counterclockwise" />
            <span>Limpiar</span>
          </button>
        </div>

        {/* TABLA DE ESCRITORIO */}

        <div className="inventory-table inventory-desktop" ref={tablaRef}>
          <DataTable
            columns={columnas}
            data={productosPaginados}
            rowKey="idProducto"
          />
        </div>

        {/* TARJETAS DE MÓVIL */}

        <div className="inventory-mobile-list">
          {productosPaginados.length === 0 ? (
            <div className="inventory-mobile-empty">
              No se encontraron productos.
            </div>
          ) : (
            productosPaginados.map((producto) => (
              <ProductoCard
                key={producto.idProducto}
                producto={producto}
                onView={abrirVerProducto}
                onEdit={abrirEditarProducto}
                onDelete={eliminarProducto}
                formatearPrecio={formatearPrecio}
              />
            ))
          )}
        </div>

        {/* PIE Y PAGINACIÓN */}

        <footer className="inventory-footer">
          <span className="inventory-record-count">
            Mostrando {primerProducto} a {ultimoProducto} de{" "}
            {productosFiltrados.length} productos
          </span>

          <Pagination
            page={paginaActual}
            totalPages={totalPaginas}
            onPageChange={setPaginaActual}
          />
        </footer>
      </section>

      {/* MODAL DE ACCESO RÁPIDO */}

      {modalRapido && (
        <div
          className="inventory-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setModalRapido("");
            }
          }}
        >
          <div className="inventory-modal">
            <div className="inventory-modal-header">
              <h2>Administrar {modalRapido.toLowerCase()}</h2>

              <button
                type="button"
                onClick={() => setModalRapido("")}
                aria-label="Cerrar modal"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>

            <div className="inventory-modal-content">
              <p>
                Desde aquí podrás administrar las {modalRapido.toLowerCase()}.
              </p>

              <span>
                El módulo de gestión se implementará en el siguiente paso.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE PRODUCTO */}

      {modalProducto.abierto && (
        <ProductoModal
          modo={modalProducto.modo}
          producto={modalProducto.producto}
          categorias={categoriasModal}
          subcategorias={subcategoriasModal}
          onClose={cerrarModalProducto}
          onSave={guardarProducto}
        />
      )}
    </section>
  );
}

export default Inventario;
