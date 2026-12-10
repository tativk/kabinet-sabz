import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Home,
  Folder,
  ShoppingBag,
  MessageSquare,
  MoreHorizontal,
  X,
  Layers,
  Palette,
  Image,
  Package,
  PanelsTopLeft,
  BookOpen,
  CircleHelp,
  FileText,
  Truck,
} from "lucide-react";

const primaryItems = [
  { label: "خانه", path: "/admin", icon: Home, end: true },
  { label: "درخواست‌ها", path: "/admin/requests", icon: Folder },
  { label: "سفارش‌ها", path: "/admin/orders", icon: ShoppingBag },
  { label: "پیام‌ها", path: "/admin/inbox", icon: MessageSquare },
];

const moreGroups = [
  {
    title: "کاتالوگ و فروش",
    items: [
      { label: "خدمات و سبک‌ها", path: "/admin/services", icon: Layers },
      { label: "کاتالوگ رنگ", path: "/admin/colors", icon: Palette },
      { label: "نمونه‌کارها", path: "/admin/portfolio", icon: Image },
      { label: "محصولات", path: "/admin/products", icon: Package },
    ],
  },
  {
    title: "محتوا و تنظیمات",
    items: [
      { label: "صفحات و ناوبری", path: "/admin/pages", icon: PanelsTopLeft },
      { label: "مجله", path: "/admin/journal", icon: BookOpen },
      { label: "پرسش‌های متداول", path: "/admin/faq", icon: CircleHelp },
      { label: "قوانین و سیاست‌ها", path: "/admin/policies", icon: FileText },
      { label: "ارسال و تخفیف", path: "/admin/commerce", icon: Truck },
    ],
  },
];

function AdminMobileNav({ open, onOpenChange }) {
  const location = useLocation();
  const isMoreActive = moreGroups.some((group) =>
    group.items.some((item) => location.pathname.startsWith(item.path))
  );

  const closeMenu = () => onOpenChange(false);

  return (
    <>
      {open && (
        <div className="gs-admin-mobile-drawer-layer">
          <button
            type="button"
            className="gs-admin-mobile-backdrop"
            onClick={closeMenu}
            aria-label="بستن منو"
          />
          <aside className="gs-admin-mobile-drawer" aria-label="منوی مدیریت">
            <div className="gs-admin-mobile-drawer-heading">
              <div>
                <strong>چوب سبز</strong>
                <span>مدیریت کارگاه</span>
              </div>
              <button type="button" onClick={closeMenu} aria-label="بستن منو">
                <X size={21} />
              </button>
            </div>

            <nav className="gs-admin-mobile-drawer-links">
              <NavLink to="/admin" end onClick={closeMenu}>
                <Home size={19} />
                <span>نمای کلی</span>
              </NavLink>
              <NavLink to="/admin/requests" onClick={closeMenu}>
                <Folder size={19} />
                <span>درخواست‌های پروژه</span>
              </NavLink>
              <NavLink to="/admin/orders" onClick={closeMenu}>
                <ShoppingBag size={19} />
                <span>سفارش‌های فروشگاه</span>
              </NavLink>
              <NavLink to="/admin/inbox" onClick={closeMenu}>
                <MessageSquare size={19} />
                <span>پیام‌ها و مشتریان</span>
              </NavLink>
              {moreGroups.map((group) => (
                <section key={group.title}>
                  <h3>{group.title}</h3>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink key={item.path} to={item.path} onClick={closeMenu}>
                        <Icon size={19} />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </section>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <nav className="gs-admin-mobile-nav" aria-label="ناوبری سریع">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => (isActive ? "gs-mobile-active" : "")}
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
        <button
          type="button"
          className={open || isMoreActive ? "gs-mobile-active" : ""}
          onClick={() => onOpenChange(!open)}
          aria-expanded={open}
          aria-label="بخش‌های بیشتر"
        >
          <MoreHorizontal size={21} />
          <span>بیشتر</span>
        </button>
      </nav>
    </>
  );
}

export default AdminMobileNav;
