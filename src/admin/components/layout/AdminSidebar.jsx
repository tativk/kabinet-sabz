import React from "react";
import { NavLink } from "react-router-dom";
import {
  PenLine,
  LayoutDashboard,
  Folder,
  ShoppingBag,
  MessageSquare,
  Layers,
  Palette,
  Image,
  Package,
  PanelsTopLeft,
  BookOpen,
  CircleHelp,
  FileText,
  Truck,
  ExternalLink,
} from "lucide-react";

const menuGroups = [
  {
    title: "میز کار",
    items: [
      {
        label: "نمای کلی",
        path: "/admin",
        icon: LayoutDashboard,
        end: true,
      },
      {
        label: "درخواست‌های پروژه",
        path: "/admin/requests",
        icon: Folder,
        count: "۴",
      },
      {
        label: "سفارش‌های فروشگاه",
        path: "/admin/orders",
        icon: ShoppingBag,
      },
      {
        label: "پیام‌ها و مشتریان",
        path: "/admin/inbox",
        icon: MessageSquare,
        count: "۲",
      },
    ],
  },
  {
    title: "کاتالوگ و فروش",
    items: [
      {
        label: "خدمات و سبک‌ها",
        path: "/admin/services",
        icon: Layers,
      },
      {
        label: "کاتالوگ رنگ",
        path: "/admin/colors",
        icon: Palette,
      },
      {
        label: "نمونه‌کارها",
        path: "/admin/portfolio",
        icon: Image,
      },
      {
        label: "محصولات",
        path: "/admin/products",
        icon: Package,
      },
    ],
  },
  {
    title: "محتوا و تنظیمات",
    items: [
      {
        label: "صفحات و ناوبری",
        path: "/admin/pages",
        icon: PanelsTopLeft,
      },
      {
        label: "مجله",
        path: "/admin/journal",
        icon: BookOpen,
      },
      {
        label: "پرسش‌های متداول",
        path: "/admin/faq",
        icon: CircleHelp,
      },
      {
        label: "قوانین و سیاست‌ها",
        path: "/admin/policies",
        icon: FileText,
      },
      {
        label: "ارسال و تخفیف",
        path: "/admin/commerce",
        icon: Truck,
      },
    ],
  },
];

function AdminSidebar() {
  return (
    <aside className="gs-admin-sidebar">
      <div className="gs-admin-brand">
        <div className="gs-admin-brand-copy">
          <strong>چوب سبز</strong>
          <span>مدیریت کارگاه</span>
        </div>

        <div className="gs-admin-brand-symbol">
          <PenLine size={29} strokeWidth={1.5} />
        </div>
      </div>

      {menuGroups.map((group) => (
        <section className="gs-admin-menu-group" key={group.title}>
          <div className="gs-admin-menu-heading">
            <span>{group.title}</span>
          </div>

          <nav className="gs-admin-menu-list">
            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `gs-admin-menu-link${isActive ? " gs-active" : ""}`
                  }
                >
                  <span className="gs-admin-menu-icon">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>

                  <span className="gs-admin-menu-label">
                    {item.label}
                  </span>

                  {item.count && (
                    <span className="gs-admin-menu-count">
                      {item.count}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </section>
      ))}

      <div className="gs-admin-sidebar-bottom">
        <div className="gs-admin-profile">
          <div className="gs-admin-avatar">س</div>

          <div className="gs-admin-profile-copy">
            <strong>سارا رضایی</strong>
            <span>مدیر کارگاه</span>
          </div>
        </div>

        <button
          type="button"
          className="gs-admin-profile-action"
          aria-label="مشاهده سایت"
          title="مشاهده سایت"
        >
          <ExternalLink size={18} />
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;