import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const [expandido, setExpandido] = useState(true);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  function alterarSidebar() {
    setExpandido((prev) => !prev);
  }

  function cerrarMenuMovil() {
    setMenuMovilAbierto(false);
  }

  useEffect(() => {
    function manejarEscape(event) {
      if (event.key === "Escape") {
        cerrarMenuMovil();
      }
    }

    document.addEventListener("keydown", manejarEscape);

    return () => {
      document.removeEventListener("keydown", manejarEscape);
    };
  }, []);

  return (
    <>
      {/* BOTÓN MÓVIL */}

      <button
        type="button"
        className="sidebar-mobile-toggle"
        onClick={() => setMenuMovilAbierto(true)}
        aria-label="Abrir menú"
        aria-expanded={menuMovilAbierto}
      >
        <i className="bi bi-list"></i>
      </button>

      {/* FONDO DEL MENÚ MÓVIL */}

      {menuMovilAbierto && (
        <button
          type="button"
          className="sidebar-mobile-overlay"
          onClick={cerrarMenuMovil}
          aria-label="Cerrar menú"
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`
          admin-sidebar
          ${expandido ? "expanded" : "collapsed"}
          ${menuMovilAbierto ? "mobile-open" : ""}
        `}
      >
        {/* ENCABEZADO */}

        <div className="sidebar-header">
          <h2>Brasa Viva</h2>

          <button
            type="button"
            className="sidebar-toggle"
            onClick={alterarSidebar}
            aria-label="Contraer o expandir menú"
            aria-expanded={expandido}
          >
            <i className="bi bi-list"></i>
          </button>

          <button
            type="button"
            className="sidebar-mobile-close"
            onClick={cerrarMenuMovil}
            aria-label="Cerrar menú"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {/* NAVEGACIÓN */}

        <nav className="sidebar-nav">
          <NavLink
            to="/admin/dashboard"
            title="Dashboard"
            onClick={cerrarMenuMovil}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-grid"></i>
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/inventario"
            title="Inventario"
            onClick={cerrarMenuMovil}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <i className="bi bi-box-seam"></i>
            <span>Inventario</span>
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
