
import React, { useMemo, useState } from "react";
import { Plus, Palette, Check } from "lucide-react";
import "./Colors.css";

const initialColors = [
  {
    id: 1,
    name: "زیتونی آرام",
    code: "DEMO-01",
    family: "سبز",
    finish: "مات",
    source: "اسکن رسمی کاتالوگ",
    hex: "#7B846E",
  },
  {
    id: 2,
    name: "ماسه‌ای روشن",
    code: "DEMO-02",
    family: "خنثی",
    finish: "مات",
    source: "اسکن رسمی کاتالوگ",
    hex: "#D4C5A8",
  },
  {
    id: 3,
    name: "گردویی",
    code: "DEMO-03",
    family: "قهوه‌ای",
    finish: "روکش",
    source: "اسکن رسمی کاتالوگ",
    hex: "#8A684F",
  },
  {
    id: 4,
    name: "شیری گرم",
    code: "DEMO-04",
    family: "خنثی",
    finish: "مات",
    source: "اسکن رسمی کاتالوگ",
    hex: "#E7DEC9",
  },
  {
    id: 5,
    name: "سبز دودی",
    code: "DEMO-05",
    family: "سبز",
    finish: "ساتن",
    source: "اسکن رسمی کاتالوگ",
    hex: "#60736A",
  },
  {
    id: 6,
    name: "بلوط طبیعی",
    code: "DEMO-06",
    family: "قهوه‌ای",
    finish: "روکش",
    source: "اسکن رسمی کاتالوگ",
    hex: "#B18B69",
  },
];

const filters = [
  "همه نمونه‌ها",
  "خانواده رنگ",
  "فینیش مات",
  "فینیش براق",
];

function ColorCard({ color, selected, onClick }) {
  return (
    <button
      type="button"
      className={`gs-color-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <div
        className="gs-color-swatch"
        style={{ backgroundColor: color.hex }}
      >
        {selected && (
          <span className="gs-color-check">
            <Check size={16} />
          </span>
        )}
      </div>

      <div className="gs-color-card-info">
        <h3>{color.name}</h3>
        <p>
          {color.code}
          <span>•</span>
          {color.family}
        </p>
      </div>

      <span className="gs-color-finish">
        <i />
        {color.finish}
      </span>
    </button>
  );
}

function Colors() {
  const [colors, setColors] = useState(initialColors);
  const [selectedId, setSelectedId] = useState(1);
  const [activeFilter, setActiveFilter] = useState("همه نمونه‌ها");
  const [notice, setNotice] = useState("");

  const selectedColor = colors.find(
    (color) => color.id === selectedId
  );

  const filteredColors = useMemo(() => {
    switch (activeFilter) {
      case "خانواده رنگ":
        return colors.filter((color) =>
          ["سبز", "قهوه‌ای", "خنثی"].includes(color.family)
        );

      case "فینیش مات":
        return colors.filter((color) => color.finish === "مات");

      case "فینیش براق":
        return colors.filter((color) =>
          ["براق", "ساتن"].includes(color.finish)
        );

      default:
        return colors;
    }
  }, [colors, activeFilter]);

  const addColor = () => {
    const nextId = Math.max(...colors.map((color) => color.id), 0) + 1;
    const nextCode = `DEMO-${String(nextId).padStart(2, "0")}`;

    const newColor = {
      id: nextId,
      name: "رنگ جدید",
      code: nextCode,
      family: "خنثی",
      finish: "مات",
      source: "اسکن رسمی کاتالوگ",
      hex: "#B8B8A8",
    };

    setColors((current) => [...current, newColor]);
    setSelectedId(nextId);
    setActiveFilter("همه نمونه‌ها");
    setNotice("نمونه رنگ جدید به فهرست نمایشی اضافه شد.");
  };

  const updateSelected = (field, value) => {
    setColors((current) =>
      current.map((color) =>
        color.id === selectedId
          ? { ...color, [field]: value }
          : color
      )
    );
    setNotice("تغییرات نمونه در پیش‌نمایش اعمال شد.");
  };

  return (
    <div className="gs-admin-colors" dir="rtl">
      <div className="gs-colors-heading">
        <div>
          <h1>کتابخانه رنگ و متریال</h1>
          <p>
            رنگ، فینیش و کد نمونه‌ها را کنار هم مقایسه کنید.
            کدهای این نما آزمایشی‌اند.
          </p>
        </div>

        <button
          type="button"
          className="gs-colors-add"
          onClick={addColor}
        >
          <Plus size={17} />
          افزودن رنگ
        </button>
      </div>

      <div className="gs-colors-tabs">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="gs-colors-layout">
        <section className="gs-colors-grid">
          {filteredColors.length > 0 ? (
            filteredColors.map((color) => (
              <ColorCard
                key={color.id}
                color={color}
                selected={selectedId === color.id}
                onClick={() => {
                  setSelectedId(color.id);
                  setNotice("");
                }}
              />
            ))
          ) : (
            <div className="gs-colors-empty">
              نمونه‌ای در این فیلتر وجود ندارد.
            </div>
          )}
        </section>

        {selectedColor && (
          <aside className="gs-color-editor">
            <h2>نمونه انتخاب‌شده</h2>

            <div
              className="gs-color-preview"
              style={{ backgroundColor: selectedColor.hex }}
            >
              <span>{selectedColor.name}</span>
            </div>

            <div className="gs-color-field">
              <label>کد نمونه</label>
              <input
                value={selectedColor.code}
                onChange={(event) =>
                  updateSelected("code", event.target.value)
                }
              />
            </div>

            <div className="gs-color-field">
              <label>خانواده / فینیش</label>
              <select
                value={selectedColor.family}
                onChange={(event) =>
                  updateSelected("family", event.target.value)
                }
              >
                <option value="سبز">سبز</option>
                <option value="خنثی">خنثی</option>
                <option value="قهوه‌ای">قهوه‌ای</option>
                <option value="سفید">سفید</option>
                <option value="طوسی">طوسی</option>
              </select>
            </div>

            <div className="gs-color-field">
              <label>منبع رنگ</label>
              <input
                value={selectedColor.source}
                onChange={(event) =>
                  updateSelected("source", event.target.value)
                }
              />
            </div>

            <div className="gs-color-field">
              <label>نوع فینیش</label>
              <select
                value={selectedColor.finish}
                onChange={(event) =>
                  updateSelected("finish", event.target.value)
                }
              >
                <option value="مات">مات</option>
                <option value="براق">براق</option>
                <option value="ساتن">ساتن</option>
                <option value="روکش">روکش</option>
              </select>
            </div>

            <button
              type="button"
              className="gs-color-save"
              onClick={() =>
                setNotice("مشخصات رنگ در پیش‌نمایش ثبت شد.")
              }
            >
              <Check size={17} />
              ویرایش نمونه
            </button>
          </aside>
        )}
      </div>

      {notice && (
        <p className="gs-colors-notice">{notice}</p>
      )}

      <p className="gs-colors-demo-note">
        اطلاعات این صفحه در حال حاضر نمونه و نمایشی است و به سرور متصل نیست.
      </p>
    </div>
  );
}

export default Colors;
