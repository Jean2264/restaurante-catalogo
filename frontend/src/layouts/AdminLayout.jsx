import "./AdminLayout.css";
import { Outlet } from "react-router-dom";
import Sidebar from "../componentes/admin/Sidebar";

function AdminLayout() {
  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
