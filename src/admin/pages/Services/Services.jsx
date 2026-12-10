
import React, { useState } from "react";
import { Plus, Check, ChevronLeft } from "lucide-react";
import "./Services.css";

const initialStyles = [
  {
    id: 1,
    name: "نئوکلاسیک",
    category: "کابینت",
    group: "نئوکلاسیک / کابینت",
    feature: "قاب‌بندی ظریف و خطوط متقارن",
    material: "انتخاب از کاتالوگ",
    sample: "آشپزخانه روشن",
    button: "درخواست مشاوره",
    image: "/images/Portfolio/portfolio-hero-kitchen.jpg",
    status: "منتشر شده",
  },
  {
    id: 2,
    name: "مدرن",
    category: "کابینت",
    group: "مدرن / کابینت",
    feature: "سطوح ساده و بدون جزئیات اضافی",
    material: "MDF و روکش مات",
    sample: "آشپزخانه مدرن",
    button: "درخواست مشاوره",
    image: "/images/Home/about-kitchen-photo.png",
    status: "منتشر شده",
  },
  {
    id: 3,
    name: "هایگلاس",
    category: "کابینت",
    group: "هایگلاس / کابینت",
    feature: "سطح براق و بازتاب نور",
    material: "هایگلاس",
    sample: "آشپزخانه هایگلاس",
    button: "درخواست مشاوره",
    image: "/images/Portfolio/portfolio-hero-kitchen.jpg",
    status: "منتشر شده",
  },
  {
    id: 4,
    name: "کلاسیک",
    category: "کابینت",
    group: "کلاسیک / کابینت",
    feature: "جزئیات تزئینی و قاب‌بندی",
    material: "چوب و روکش",
    sample: "آشپزخانه کلاسیک",
    button: "درخواست مشاوره",
    image: "/images/Home/about-kitchen-photo.png",
    status: "منتشر شده",
  },
];

const categories = [
  { id: "کابینت", label: "کابینت / ۷ سبک" },
  { id: "پوشش دیوار", label: "پوشش دیوار / ۳ گروه" },
  { id: "سایر خدمات", label: "سایر خدمات" },
];

function Services() {
  const [styles, setStyles] = useState(initialStyles);
  const [activeCategory, setActiveCategory] = useState("کابینت");
  const [selectedId, setSelectedId] = useState(1);
  const [form, setForm] = useState(initialStyles[0]);
  const [notice, setNotice] = useState("");

  const visibleStyles = styles.filter(
    (style) => style.category === activeCategory
  );

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setNotice("");
  };

  const selectStyle = (style) => {
    setSelectedId(style.id);
    setForm({ ...style });
    setNotice("");
  };

  const saveDetails = (event) => {
    event.preventDefault();

    setStyles((current) =>
      current.map((style) =>
        style.id === selectedId ? { ...form } : style
      )
    );

    setNotice("تغییرات در همین نمایش ذخیره شد.");
  };

  const addService = () => {
    const newId = Math.max(...styles.map((style) => style.id), 0) + 1;

    const newStyle = {
      id: newId,
      name: "خدمت جدید",
      category: activeCategory,
      group: "نام گروه را وارد کنید",
      feature: "",
      material: "",
      sample: "",
      button: "درخواست مشاوره",
      image: "/images/Home/about-kitchen-photo.png",
      status: "پیش‌نویس",
    };

    setStyles((current) => [...current, newStyle]);
    setSelectedId(newId);
    setForm(newStyle);
    setNotice("");
  };

  return (
    <div className="gs-admin-services" dir="rtl">
      <div className="gs-services-heading">
        <div>
          <h1>خدمات و سبک‌ها</h1>
          <p>
            صفحه هر سبک را با معرفی متریال و نمونه‌کارهای مرتبط تنظیم کنید.
          </p>
        </div>

        <button
          type="button"
          className="gs-services-add"
          onClick={addService}
        >
          <Plus size={17} />
          افزودن خدمت
        </button>
      </div>

      <div className="gs-services-tabs">
        {categories.map((category) => (
          <button
            type="button"
            key={category.id}
            className={activeCategory === category.id ? "active" : ""}
            onClick={() => {
              setActiveCategory(category.id);
              const first = styles.find(
                (style) => style.category === category.id
              );

              if (first) selectStyle(first);
              else {
                setSelectedId(null);
                setForm({
                  id: null,
                  name: "",
                  category: category.id,
                  group: "",
                  feature: "",
                  material: "",
                  sample: "",
                  button: "درخواست مشاوره",
                  image: "/images/Home/about-kitchen-photo.png",
                  status: "پیش‌نویس",
                });
              }
            }}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="gs-services-layout">
        <form className="gs-service-editor" onSubmit={saveDetails}>
          <h2>ویرایش {form.name || "خدمت جدید"}</h2>

          <div className="gs-service-field">
            <label htmlFor="gs-service-group">نام و گروه</label>
            <input
              id="gs-service-group"
              value={form.group}
              onChange={(event) => updateForm("group", event.target.value)}
              placeholder="نام گروه را وارد کنید"
            />
          </div>

          <div className="gs-service-field">
            <label htmlFor="gs-service-feature">ویژگی شاخص</label>
            <input
              id="gs-service-feature"
              value={form.feature}
              onChange={(event) => updateForm("feature", event.target.value)}
              placeholder="ویژگی شاخص این سبک"
            />
          </div>

          <div className="gs-service-field">
            <label htmlFor="gs-service-material">متریال و رنگ</label>
            <input
              id="gs-service-material"
              value={form.material}
              onChange={(event) => updateForm("material", event.target.value)}
              placeholder="متریال و رنگ"
            />
          </div>

          <div className="gs-service-field">
            <label htmlFor="gs-service-sample">نمونه‌کار مرتبط</label>
            <input
              id="gs-service-sample"
              value={form.sample}
              onChange={(event) => updateForm("sample", event.target.value)}
              placeholder="عنوان نمونه‌کار"
            />
          </div>

          <div className="gs-service-field">
            <label htmlFor="gs-service-button">دکمه صفحه</label>
            <input
              id="gs-service-button"
              value={form.button}
              onChange={(event) => updateForm("button", event.target.value)}
              placeholder="متن دکمه"
            />
          </div>

          <button type="submit" className="gs-service-save">
            <Check size={17} />
            ذخیره مشخصات
          </button>

          {notice && <p className="gs-service-notice">{notice}</p>}
        </form>

        <section className="gs-services-gallery">
          {visibleStyles.length > 0 ? (
            <>
              {visibleStyles[0] && (
                <button
                  type="button"
                  className={`gs-service-featured ${
                    selectedId === visibleStyles[0].id ? "chosen" : ""
                  }`}
                  onClick={() => selectStyle(visibleStyles[0])}
                >
                  <div className="gs-service-featured-image">
                    <img
                      src={visibleStyles[0].image}
                      alt={visibleStyles[0].name}
                    />
                    <span className="gs-service-status">
                      <i />
                      {visibleStyles[0].status}
                    </span>
                  </div>

                  <div className="gs-service-card-info">
                    <div>
                      <h3>{visibleStyles[0].name}</h3>
                      <p>{visibleStyles[0].category} / منتخب صفحه خدمات</p>
                    </div>
                    <ChevronLeft size={18} />
                  </div>
                </button>
              )}

              <div className="gs-services-small-grid">
                {visibleStyles.slice(1).map((style) => (
                  <button
                    type="button"
                    key={style.id}
                    className={`gs-service-small-card ${
                      selectedId === style.id ? "chosen" : ""
                    }`}
                    onClick={() => selectStyle(style)}
                  >
                    <img src={style.image} alt={style.name} />
                    <div className="gs-service-card-info">
                      <div>
                        <h3>{style.name}</h3>
                        <p>سبک کابینت</p>
                      </div>
                      <ChevronLeft size={17} />
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="gs-services-empty">
              <h3>هنوز خدمتی در این گروه ثبت نشده است.</h3>
              <p>برای شروع، روی «افزودن خدمت» کلیک کنید.</p>
            </div>
          )}
        </section>
      </div>

      <p className="gs-services-demo-note">
        اطلاعات این صفحه نمونه است و تغییرات فعلاً فقط در وضعیت محلی صفحه نگهداری می‌شوند.
      </p>
    </div>
  );
}

export default Services;
