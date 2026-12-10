import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/layout/AdminSidebar";
import AdminHeader from "../components/layout/AdminHeader";
import AdminMobileNav from "../components/layout/AdminMobileNav";

import "../styles/variables.css";
import "../styles/admin.css";

function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="gs-admin">
      <div className="gs-admin-shell">
        <AdminSidebar />

        <div className="gs-admin-main">
          <AdminHeader onMenuClick={() => setMobileMenuOpen(true)} />

          <main className="gs-admin-content">
            <Outlet />
          </main>
        </div>
      </div>

      <AdminMobileNav
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
      />
    </div>
  );
}

export default AdminLayout;
