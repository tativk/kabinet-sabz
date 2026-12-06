import React, { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiExternalLink, FiFileText, FiGrid, FiLogOut, FiMenu, FiUser, FiX } from "react-icons/fi";
import AdminDashboard, { useAdminResources } from "../components/admin/AdminDashboard";
import AdminAbout from "../components/admin/AdminAbout";
import "./admin.css";

const publicRoot = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
const logo = `${publicRoot}/images/logo.png`;
const leaf = `${publicRoot}/images/Terms/terms-leaf.png`;

function Sidebar({ activeTab, onSelect, onClose }) {
  return (
    <>
      <div className="wd-brand">
        <img src={logo} alt="" />
        <strong>چوب سبز</strong>
        <span>پنل مدیریت</span>
      </div>
      <nav className="wd-nav" aria-label="منوی پنل مدیریت">
        <button type="button" className={`wd-nav-link${activeTab === "dashboard" ? " active" : ""}`} aria-current={activeTab === "dashboard" ? "page" : undefined} onClick={() => { onSelect("dashboard"); onClose?.(); }}>
          <FiGrid /> داشبورد
        </button>
        <button type="button" className={`wd-nav-link${activeTab === "about" ? " active" : ""}`} aria-current={activeTab === "about" ? "page" : undefined} onClick={() => { onSelect("about"); onClose?.(); }}>
          <FiFileText /> مدیریت درباره ما
        </button>
      </nav>
      <div className="wd-side-bottom">
        <img src={leaf} alt="" />
        <a href="/" onClick={onClose}><FiLogOut /> بازگشت به سایت</a>
      </div>
    </>
  );
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeSection, setActiveSection] = useState("");
  const dialog = useRef(null);
  const { about, health, refresh } = useAdminResources();

  function selectAboutSection(section) {
    setActiveSection(section);
    setActiveTab("about");
  }

  useEffect(() => {
    const media = window.matchMedia("(min-width: 861px)");
    const closeOnDesktop = () => { if (media.matches) dialog.current?.close(); };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="wd-panel" dir="rtl" lang="fa" style={{ "--wd-leaf": `url("${leaf}")` }}>
      <a className="wd-skip" href="#wd-main">رفتن به محتوای صفحه</a>
      <aside className="wd-side"><Sidebar activeTab={activeTab} onSelect={setActiveTab} /></aside>
      <dialog ref={dialog} className="wd-drawer" aria-label="منوی مدیریت">
        <button type="button" className="wd-close" onClick={() => dialog.current?.close()}><FiX /> بستن منو</button>
        <Sidebar activeTab={activeTab} onSelect={setActiveTab} onClose={() => dialog.current?.close()} />
      </dialog>
      <div className="wd-workspace">
        <header className="wd-top">
          <div className="wd-top-right">
            <button type="button" className="wd-menu-button wd-pill" aria-label="باز کردن منوی مدیریت" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><FiMenu /></button>
            <a className="wd-account" href="/admin/content/aboutpage/" target="_blank" rel="noreferrer" title="ورود به مدیریت جنگو"><span className="wd-avatar"><FiUser /></span> مدیریت سیستم <FiChevronDown size={15} /></a>
          </div>
          <a className="wd-pill" href="/" target="_blank" rel="noreferrer"><FiExternalLink /> مشاهده سایت</a>
        </header>
        <main id="wd-main" tabIndex={-1} className={`wd-main${activeTab === "about" ? " wd-main-about" : ""}`}>
          {activeTab === "dashboard" ? (
            <AdminDashboard about={about} health={health} refresh={refresh} onOpenAbout={() => { setActiveSection(""); setActiveTab("about"); }} onSelectAboutSection={selectAboutSection} />
          ) : (
            <AdminAbout about={about} refresh={refresh} activeSection={activeSection} onSectionChange={setActiveSection} />
          )}
        </main>
      </div>
    </div>
  );
}
