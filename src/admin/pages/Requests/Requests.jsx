
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, SlidersHorizontal, ChevronLeft } from "lucide-react";
import "./Requests.css";

const requestColumns = [
  {
    id: "received",
    title: "دریافت شد",
    tone: "received",
    items: [
      {
        number: "۱۰۴۴",
        title: "بازطراحی آشپزخانه",
        type: "مشاوره",
        customer: "ناهید احمدی",
        initial: "ن",
      },
      {
        number: "۱۰۴۳",
        title: "ترمووال اتاق نشیمن",
        type: "پروژه",
        customer: "امیر ساعی",
        initial: "ا",
      },
    ],
  },
  {
    id: "review",
    title: "در بررسی",
    tone: "review",
    items: [
      {
        number: "۱۰۴۲",
        title: "کابینت مدرن",
        type: "پروژه",
        customer: "لیلا نوری",
        initial: "ل",
      },
      {
        number: "۱۰۴۱",
        title: "انتخاب روکش کابینت",
        type: "مشاوره",
        customer: "رامین شریفی",
        initial: "ر",
      },
    ],
  },
  {
    id: "visit",
    title: "بازدید",
    tone: "visit",
    items: [
      {
        number: "۱۰۴۰",
        title: "کمد دیواری اتاق خواب",
        type: "پروژه",
        customer: "آرمان مرادی",
        initial: "آ",
      },
    ],
  },
];

function RequestCard({ item, onOpen }) {
  return (
    <article className="gs-request-card">
      <span className="gs-request-number">
        پرونده {item.number}
      </span>

      <h3>{item.title}</h3>

      <div className="gs-request-type">
        <span className="gs-request-type-dot" />
        {item.type}
      </div>

      <div className="gs-request-card-footer">
        <div className="gs-request-customer">
          <span className="gs-request-avatar">
            {item.initial}
          </span>
          <span>{item.customer}</span>
        </div>

        <button
          className="gs-request-open"
          type="button"
          onClick={onOpen}
          aria-label={`مشاهده درخواست ${item.title}`}
          title="مشاهده درخواست"
        >
          <ChevronLeft size={19} />
        </button>
      </div>
    </article>
  );
}

function Requests() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("board");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="gs-admin-requests" dir="rtl">
      {/* عنوان صفحه */}
      <div className="gs-requests-heading">
        <div>
          <h1>درخواست‌های پروژه</h1>
          <p>
            مشاوره و اجرای پروژه را از اولین تماس تا بازدید دنبال کنید.
          </p>
        </div>

        <button
          className="gs-request-new"
          type="button"
          onClick={() => navigate("/admin/requests/new")}
        >
          <Plus size={19} />
          درخواست جدید
        </button>
      </div>

      {/* نوار ابزار */}
      <div className="gs-requests-toolbar">
        <div className="gs-requests-tabs">
          <button
            type="button"
            className={activeTab === "board" ? "active" : ""}
            onClick={() => setActiveTab("board")}
          >
            تابلوی پیگیری
          </button>

          <button
            type="button"
            className={activeTab === "list" ? "active" : ""}
            onClick={() => setActiveTab("list")}
          >
            فهرست درخواست‌ها
          </button>

          <button
            type="button"
            className={activeTab === "archive" ? "active" : ""}
            onClick={() => setActiveTab("archive")}
          >
            بایگانی
          </button>
        </div>

        <button
          className={`gs-request-filter ${showFilters ? "active" : ""}`}
          type="button"
          onClick={() => setShowFilters((value) => !value)}
        >
          فیلترها
          <SlidersHorizontal size={17} />
        </button>
      </div>

      {/* فیلترها */}
      {showFilters && (
        <div className="gs-request-filter-panel">
          <span>فیلترهای نمایشی</span>
          <span>نوع درخواست: همه</span>
          <span>وضعیت: همه</span>

          <button
            type="button"
            onClick={() => setShowFilters(false)}
          >
            بستن
          </button>
        </div>
      )}

      {/* محتوای صفحه */}
      {activeTab === "board" ? (
        <div className="gs-requests-board">
          {requestColumns.map((column) => (
            <section
              className="gs-request-column"
              key={column.id}
            >
              <div className="gs-request-column-header">
                <span
                  className={`gs-request-status ${column.tone}`}
                >
                  <span className="gs-request-status-dot" />
                  {column.title}
                </span>

                <span className="gs-request-count">
                  {column.items.length.toLocaleString("fa-IR")} پرونده
                </span>
              </div>

              <div className="gs-request-column-items">
                {column.items.map((item) => (
                  <RequestCard
                    item={item}
                    key={item.number}
                    onOpen={() =>
                      navigate(
                        `/admin/requests/${encodeURIComponent(item.number)}`
                      )
                    }
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="gs-requests-empty">
          {activeTab === "list"
            ? "نمای فهرست درخواست‌ها در مرحله بعد تکمیل می‌شود."
            : "در حال حاضر پرونده‌ای در بایگانی نمونه وجود ندارد."}
        </div>
      )}

      {/* توضیح اطلاعات نمونه */}
      <p className="gs-requests-demo-note">
        اطلاعات این صفحه در حال حاضر نمونه و نمایشی است.
      </p>
    </div>
  );
}

export default Requests;
