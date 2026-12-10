import React from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/layout/AdminSidebar";
import AdminHeader from "../components/layout/AdminHeader";

import "../styles/variables.css";
import "../styles/admin.css";

function AdminLayout() {
  return (
    <div className="gs-admin">
      <div className="gs-admin-shell">
        <AdminSidebar />

        <div className="gs-admin-main">
          <AdminHeader />

          <main className="gs-admin-content">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;