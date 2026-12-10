import React from "react";
import {
  Search,
  Bell,
  ChevronLeft,
  Menu,
} from "lucide-react";

function AdminHeader({ title = "نمای کلی", onMenuClick }) {
  return (
    <header className="gs-admin-header">
      <div className="gs-admin-header-right">
        <div className="gs-admin-breadcrumb">
          <strong>کارگاه چوب سبز</strong>
          <ChevronLeft size={15} />
          <span>{title}</span>
        </div>

        <button
          type="button"
          className="gs-admin-mobile-menu-button"
          onClick={onMenuClick}
          aria-label="باز کردن منو"
        >
          <Menu size={21} />
        </button>
      </div>

      <div className="gs-admin-header-left">
        <label className="gs-admin-search">
          <input
            type="search"
            placeholder="جست‌وجو در پنل"
            aria-label="جست‌وجو در پنل"
          />
          <Search size={17} />
        </label>

        <button
          type="button"
          className="gs-admin-notification"
          aria-label="اعلان‌ها"
        >
          <Bell size={19} />
          <span className="gs-admin-notification-dot" />
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;