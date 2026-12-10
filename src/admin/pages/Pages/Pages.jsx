
import React, { useState } from "react";
import { Layers3, GripVertical, Check, Image as ImageIcon } from "lucide-react";
import "./Pages.css";

const initialPages = [
  { id: "home", label: "خانه" },
  { id: "about", label: "درباره‌ما" },
  { id: "contact", label: "تماس" },
  { id: "header", label: "هدر و فوتر" },
  { id: "shop", label: "خانه فروشگاه" },
];

const initialSections = [
  {
    id: 1,
    title: "تصویر آغازین",
    image: "/images/Portfolio/portfolio-project-kitchen-modern.jpg",
    heading: "طراحی کابینت برای فضای شما",
    buttonText: "درخواست مشاوره",
    buttonTarget: "فرم درخواست مشاوره",
    alt: "آشپزخانه با کابینت چوبی روشن",
  },
  {
    id: 2,
    title: "خدمات منتخب",
    image: "/images/Portfolio/portfolio-project-library.jpg",
    heading: "خدمات طراحی و اجرا",
    buttonText: "مشاهده خدمات",
    buttonTarget: "بخش خدمات",
    alt: "نمونه خدمات کابینت",
  },
  {
    id: 3,
    title: "پروژه‌های منتخب",
    image: "/images/Portfolio/portfolio-project-tvwall.jpg",
    heading: "نمونه پروژه‌های اجراشده",
    buttonText: "مشاهده پروژه‌ها",
    buttonTarget: "صفحه نمونه‌کارها",
    alt: "نمونه پروژه اجراشده",
  },
  {
    id: 4,
    title: "درباره برند",
    image: "/images/Portfolio/portfolio-project-closet.jpg",
    heading: "با کارگاه چوب سبز آشنا شوید",
    buttonText: "درباره ما",
    buttonTarget: "صفحه درباره ما",
    alt: "نمونه طراحی داخلی",
  },
  {
    id: 5,
    title: "نظر مشتریان",
    image: "/images/Portfolio/portfolio-project-bedroom.jpg",
    heading: "تجربه مشتریان ما",
    buttonText: "مشاهده نظرات",
    buttonTarget: "بخش نظرات",
    alt: "نمونه فضای داخلی",
  },
  {
    id: 6,
    title: "دعوت به مشاوره",
    image: "/images/Portfolio/portfolio-contact-banner.jpg",
    heading: "برای شروع پروژه آماده‌اید؟",
    buttonText: "درخواست مشاوره",
    buttonTarget: "فرم درخواست مشاوره",
    alt: "ارتباط با کارگاه چوب سبز",
  },
];

function Pages() {
  const [activePage, setActivePage] = useState("home");
  const [sections, setSections] = useState(initialSections);
  const [activeSection, setActiveSection] = useState(1);
  const [saved, setSaved] = useState(false);
  const [draggedId, setDraggedId] = useState(null);

  const selectedSection =
    sections.find((section) => section.id === activeSection) || sections[0];

  const updateField = (field, value) => {
    setSections((current) =>
      current.map((section) =>
        section.id === activeSection
          ? { ...section, [field]: value }
          : section
      )
    );
    setSaved(false);
  };

  const moveSection = (targetId) => {
    if (!draggedId || draggedId === targetId) return;

    setSections((current) => {
      const items = [...current];
      const from = items.findIndex((item) => item.id === draggedId);
      const to = items.findIndex((item) => item.id === targetId);

      if (from < 0 || to < 0) return current;

      const [moved] = items.splice(from, 1);
      items.splice(to, 0, moved);
      return items;
    });

    setDraggedId(null);
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  if (!selectedSection) return null;

  return (
    <div className="gs-pages" dir="rtl">
      <div className="gs-pages-heading">
        <h1>صفحات و ناوبری</h1>
        <p>
          ترتیب بخش‌ها و محتوای صفحه را کنار پیش‌نمایش همان بخش ویرایش کنید.
        </p>
      </div>

      <div className="gs-pages-tabs">
        {initialPages.map((page) => (
          <button
            type="button"
            key={page.id}
            className={`gs-pages-tab ${
              activePage === page.id ? "active" : ""
            }`}
            onClick={() => {
              setActivePage(page.id);
              setSaved(false);
            }}
          >
            {page.label}
          </button>
        ))}
      </div>

      <div className="gs-pages-workspace">
        <section className="gs-pages-editor">
          <div className="gs-pages-card-heading">
            <h2>{selectedSection.title}</h2>
            <span className="gs-pages-preview-label">
              پیش‌نمایش صفحه
            </span>
          </div>

          <div className="gs-pages-image-wrap">
            <img
              src={selectedSection.image}
              alt={selectedSection.alt}
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.nextSibling.style.display = "flex";
              }}
            />
            <div className="gs-pages-image-fallback">
              <ImageIcon size={30} />
              <span>تصویری برای این بخش انتخاب نشده است</span>
            </div>
          </div>

          <div className="gs-pages-fields">
            <div className="gs-pages-field">
              <label htmlFor="section-heading">عنوان بخش</label>
              <input
                id="section-heading"
                value={selectedSection.heading}
                onChange={(event) =>
                  updateField("heading", event.target.value)
                }
              />
            </div>

            <div className="gs-pages-fields-row">
              <div className="gs-pages-field">
                <label htmlFor="button-text">متن دکمه</label>
                <input
                  id="button-text"
                  value={selectedSection.buttonText}
                  onChange={(event) =>
                    updateField("buttonText", event.target.value)
                  }
                />
              </div>

              <div className="gs-pages-field">
                <label htmlFor="button-target">مقصد دکمه</label>
                <input
                  id="button-target"
                  value={selectedSection.buttonTarget}
                  onChange={(event) =>
                    updateField("buttonTarget", event.target.value)
                  }
                />
              </div>
            </div>

            <div className="gs-pages-field">
              <label htmlFor="image-alt">متن جایگزین عکس</label>
              <input
                id="image-alt"
                value={selectedSection.alt}
                onChange={(event) =>
                  updateField("alt", event.target.value)
                }
              />
            </div>
          </div>

          <div className="gs-pages-editor-footer">
            <button
              type="button"
              className="gs-pages-save"
              onClick={handleSave}
            >
              <Check size={17} />
              {saved ? "تغییرات ثبت شد" : "ذخیره تغییرات"}
            </button>

            {saved && (
              <span className="gs-pages-save-message">
                تغییرات در این پیش‌نمایش ثبت شد.
              </span>
            )}
          </div>
        </section>

        <aside className="gs-pages-structure">
          <h2>ساختار صفحه {activePage === "home" ? "خانه" : initialPages.find((p) => p.id === activePage)?.label}</h2>

          <div className="gs-pages-section-list">
            {sections.map((section, index) => (
              <div
                key={section.id}
                className={`gs-pages-section-item ${
                  activeSection === section.id ? "active" : ""
                } ${draggedId === section.id ? "dragging" : ""}`}
                draggable
                onDragStart={() => setDraggedId(section.id)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => moveSection(section.id)}
                onDragEnd={() => setDraggedId(null)}
              >
                <button
                  type="button"
                  className="gs-pages-section-select"
                  onClick={() => {
                    setActiveSection(section.id);
                    setSaved(false);
                  }}
                >
                  <span className="gs-pages-section-number">
                    {index + 1}
                  </span>
                  <span className="gs-pages-section-title">
                    {section.title}
                  </span>
                  <Layers3 size={17} />
                </button>

                <span
                  className="gs-pages-drag-handle"
                  title="برای جابه‌جایی، بکشید"
                >
                  <GripVertical size={16} />
                </span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Pages;
