import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const [expandido, setExpandido] = useState(true);

  function alterarSidebar() {
    setExpandido((prev) => !prev);
  }

  return (
    <aside className={`admin-sidebar ${expandido ? "expanded" : "collapsed"}`}>
      {/* Encabezado */}
      <div className="sidebar-header">
        {expandido && <h2>Brasa Viva</h2>}

        <button
          type="button"
          className="sidebar-toggle"
          onClick={alterarSidebar}
          aria-label="Contraer o expandir menú"
          aria-expanded={expandido}
        >
          <i className="bi bi-list"></i>
        </button>
      </div>

      {/* Navegación */}
      <nav className="sidebar-nav">
        <NavLink
          to="/admin/dashboard"
          title="Dashboard"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <i className="bi bi-grid"></i>
          {expandido && <span>Dashboard</span>}
        </NavLink>

        <NavLink
          to="/admin/inventario"
          title="Inventario"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <i className="bi bi-box-seam"></i>
          {expandido && <span>Inventario</span>}
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
