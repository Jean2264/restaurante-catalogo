import { useEffect, useRef, useState } from "react";
import Combobox from "../comun/Combobox";
import "./ProductoModal.css";

function ProductoModal({
  onClose,
  onSave,
  producto = null,
  modo = "crear",
  categorias = [],
  subcategorias = [],
}) {
  const soloLectura = modo === "ver";

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [subcategoria, setSubcategoria] = useState("");
  const [imagenes, setImagenes] = useState([]);
  const [error, setError] = useState("");

  const inputImagenesRef = useRef(null);
  const urlsTemporalesRef = useRef([]);

  // Carga los datos al crear, editar o consultar un producto.
  useEffect(() => {
    if (producto) {
      setNombre(producto.nombre || "");
      setDescripcion(producto.descripcion || "");
      setPrecio(producto.precio ?? "");
      setCategoria(producto.categoria || "");
      setSubcategoria(producto.subcategoria || "");

      setImagenes(
        (producto.imagenes || []).map((imagen) => ({
          ...imagen,
          url: imagen.url || imagen,
          archivo: null,
        })),
      );
    } else {
      setNombre("");
      setDescripcion("");
      setPrecio("");
      setCategoria("");
      setSubcategoria("");
      setImagenes([]);
    }

    setError("");
  }, [producto, modo]);

  // Libera las URLs temporales creadas para las vistas previas.
  useEffect(() => {
    return () => {
      urlsTemporalesRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, []);

  function manejarCategoria(valor) {
    setCategoria(valor);
    setSubcategoria("");
  }

  function manejarImagenes(event) {
    const archivos = Array.from(event.target.files || []);

    const espacioDisponible = 5 - imagenes.length;

    if (espacioDisponible <= 0) {
      setError("Un producto puede tener como máximo 5 imágenes.");
      event.target.value = "";
      return;
    }

    const archivosSeleccionados = archivos.slice(0, espacioDisponible);

    const nuevasImagenes = archivosSeleccionados.map((archivo) => {
      const url = URL.createObjectURL(archivo);
      urlsTemporalesRef.current.push(url);

      return {
        url,
        archivo,
        nombre: archivo.name,
      };
    });

    setImagenes((actuales) => [...actuales, ...nuevasImagenes]);
    setError("");

    event.target.value = "";
  }

  function eliminarImagen(indice) {
    setImagenes((actuales) => actuales.filter((_, index) => index !== indice));
  }

  function manejarSubmit(event) {
    event.preventDefault();

    if (soloLectura) return;

    if (!nombre.trim()) {
      setError("El nombre del producto es obligatorio.");
      return;
    }

    const precioNumerico = Number(precio);

    if (!precio || !Number.isFinite(precioNumerico) || precioNumerico <= 0) {
      setError("Ingresá un precio válido mayor a cero.");
      return;
    }

    if (!categoria) {
      setError("Seleccioná una categoría.");
      return;
    }

    if (!subcategoria) {
      setError("Seleccioná una subcategoría.");
      return;
    }

    const datosProducto = {
      ...(producto || {}),
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      precio: precioNumerico,
      categoria,
      subcategoria,
      imagenes,
    };

    onSave(datosProducto);
  }

  const opcionesCategorias = categorias;
  const opcionesSubcategorias = subcategorias;

  const titulo =
    modo === "crear"
      ? "Agregar producto"
      : modo === "editar"
        ? "Editar producto"
        : "Detalle del producto";

  return (
    <div
      className="producto-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="producto-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="producto-modal-titulo"
      >
        <header className="producto-modal-header">
          <div>
            <h2 id="producto-modal-titulo">{titulo}</h2>
            <p>
              {soloLectura
                ? "Información del producto."
                : "Completá los datos del producto."}
            </p>
          </div>

          <button
            type="button"
            className="producto-modal-close"
            onClick={onClose}
            aria-label="Cerrar"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </header>

        <form className="producto-modal-form" onSubmit={manejarSubmit}>
          <div className="producto-modal-body">
            <div className="producto-form-grid">
              <div className="producto-form-group">
                <label>Código</label>
                <input
                  type="text"
                  value={
                    producto?.codigo ||
                    (modo === "crear" ? "Se asignará al guardar" : "")
                  }
                  disabled
                  placeholder="Código del producto"
                />
              </div>

              <div className="producto-form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(event) => setNombre(event.target.value)}
                  placeholder="Nombre del producto"
                  disabled={soloLectura}
                  maxLength={120}
                />
              </div>

              <div className="producto-form-group">
                <label>Precio *</label>
                <input
                  type="number"
                  value={precio}
                  onChange={(event) => setPrecio(event.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  disabled={soloLectura}
                />
              </div>

              <div className="producto-form-group">
                <label>Categoría *</label>
                <Combobox
                  options={opcionesCategorias}
                  value={categoria}
                  onChange={manejarCategoria}
                  placeholder="Seleccionar categoría"
                  getOptionValue={(option) =>
                    typeof option === "string" ? option : option.id
                  }
                  getOptionLabel={(option) =>
                    typeof option === "string" ? option : option.nombre
                  }
                  disabled={soloLectura}
                />
              </div>

              <div className="producto-form-group">
                <label>Subcategoría *</label>
                <Combobox
                  options={opcionesSubcategorias}
                  value={subcategoria}
                  onChange={setSubcategoria}
                  placeholder={
                    categoria
                      ? "Seleccionar subcategoría"
                      : "Primero seleccioná una categoría"
                  }
                  getOptionValue={(option) =>
                    typeof option === "string" ? option : option.id
                  }
                  getOptionLabel={(option) =>
                    typeof option === "string" ? option : option.nombre
                  }
                  disabled={soloLectura || !categoria}
                />
              </div>

              <div className="producto-form-group producto-form-full">
                <label>Descripción</label>
                <textarea
                  value={descripcion}
                  onChange={(event) => setDescripcion(event.target.value)}
                  placeholder="Descripción del producto..."
                  rows={4}
                  disabled={soloLectura}
                  maxLength={500}
                />
              </div>

              <div className="producto-form-group producto-form-full">
                <div className="producto-imagenes-header">
                  <label>Imágenes</label>
                  <span>{imagenes.length}/5 imágenes</span>
                </div>

                <div className="producto-imagenes-grid">
                  {imagenes.map((imagen, index) => (
                    <div
                      className="producto-imagen-preview"
                      key={`${imagen.url}-${index}`}
                    >
                      <img src={imagen.url} alt={`Imagen ${index + 1}`} />

                      {!soloLectura && (
                        <button
                          type="button"
                          onClick={() => eliminarImagen(index)}
                          aria-label="Eliminar imagen"
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      )}
                    </div>
                  ))}

                  {!soloLectura && imagenes.length < 5 && (
                    <button
                      type="button"
                      className="producto-imagen-agregar"
                      onClick={() => inputImagenesRef.current?.click()}
                    >
                      <i className="bi bi-plus-lg"></i>
                      <span>Agregar imagen</span>
                    </button>
                  )}
                </div>

                <input
                  ref={inputImagenesRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={manejarImagenes}
                />

                <small>Podés cargar hasta 5 imágenes por producto.</small>
              </div>
            </div>

            {error && (
              <div className="producto-modal-error">
                <i className="bi bi-exclamation-circle"></i>
                {error}
              </div>
            )}
          </div>

          <footer className="producto-modal-footer">
            <button
              type="button"
              className="producto-modal-btn-cancelar"
              onClick={onClose}
            >
              {soloLectura ? "Cerrar" : "Cancelar"}
            </button>

            {!soloLectura && (
              <button type="submit" className="producto-modal-btn-guardar">
                <i className="bi bi-check-lg"></i>
                {modo === "crear" ? "Guardar producto" : "Guardar cambios"}
              </button>
            )}
          </footer>
        </form>
      </section>
    </div>
  );
}

export default ProductoModal;
