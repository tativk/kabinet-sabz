
import React, { useMemo, useState } from "react";
import { Plus, BookOpen } from "lucide-react";
import "./Journal.css";

const initialArticles = [
  {
    id: 1,
    title: "مدرن یا نئوکلاسیک؟",
    subtitle: "راهنمای انتخاب سبک",
    category: "سبک‌ها",
    date: "۲۱ آذر",
    status: "پیش‌نویس",
  },
  {
    id: 2,
    title: "انتخاب متریال برای نشیمن",
    subtitle: "راهنمای خرید و اجرا",
    category: "متریال",
    date: "۲۰ آذر",
    status: "در بازبینی",
  },
  {
    id: 3,
    title: "جزئیات دیوار تلویزیون",
    subtitle: "ایده‌هایی برای فضای نشیمن",
    category: "پوشش دیوار",
    date: "۱۷ آذر",
    status: "منتشر شده",
  },
  {
    id: 4,
    title: "هماهنگی رنگ کابینت با کف",
    subtitle: "مقاله ویژه مجله",
    category: "رنگ",
    date: "۱۶ آذر",
    status: "منتشر شده",
  },
];

const filters = ["همه مقاله‌ها", "پیش‌نویس", "در بازبینی", "منتشر شده"];

function Journal() {
  const [articles, setArticles] = useState(initialArticles);
  const [activeFilter, setActiveFilter] = useState("همه مقاله‌ها");

  const filteredArticles = useMemo(() => {
    if (activeFilter === "همه مقاله‌ها") return articles;
    return articles.filter((article) => article.status === activeFilter);
  }, [articles, activeFilter]);

  const addArticle = () => {
    const newArticle = {
      id: Date.now(),
      title: "عنوان مقاله جدید",
      subtitle: "برای ویرایش آماده است",
      category: "دسته‌بندی نشده",
      date: "امروز",
      status: "پیش‌نویس",
    };

    setArticles((current) => [newArticle, ...current]);
    setActiveFilter("همه مقاله‌ها");
  };

  return (
    <div className="gs-journal" dir="rtl">
      <div className="gs-journal-heading">
        <div>
          <h1>میز تحریریه</h1>
          <p>
            مقالات آموزشی را از پیش‌نویس تا انتخاب برای صفحه مجله مدیریت کنید.
          </p>
        </div>

        <button
          type="button"
          className="gs-journal-new-button"
          onClick={addArticle}
        >
          <Plus size={18} />
          مقاله جدید
        </button>
      </div>

      <div className="gs-journal-tabs">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={`gs-journal-tab ${
              activeFilter === filter ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <section className="gs-journal-feature">
        <div className="gs-journal-feature-content">
          <span className="gs-journal-feature-label">مقاله ویژه مجله</span>
          <h2>راهنمای هماهنگی رنگ کابینت با کف</h2>
          <div className="gs-journal-feature-meta">
            <span>راهنمای رنگ</span>
            <span className="gs-journal-meta-separator">/</span>
            <span>۵ دقیقه مطالعه</span>
          </div>
          <BookOpen size={20} className="gs-journal-feature-icon" />
        </div>

        <div className="gs-journal-feature-image">
          <img
            src="/images/Portfolio/portfolio-project-kitchen-modern.jpg"
            alt="آشپزخانه با کابینت و متریال هماهنگ"
          />
        </div>
      </section>

      <section className="gs-journal-table-card">
        <div className="gs-journal-table-heading">
          <h2>صف انتشار</h2>
          <span>{filteredArticles.length} مقاله</span>
        </div>

        <div className="gs-journal-table-wrap">
          <table className="gs-journal-table">
            <thead>
              <tr>
                <th>عنوان مقاله</th>
                <th>دسته</th>
                <th>آخرین ویرایش</th>
                <th>وضعیت</th>
              </tr>
            </thead>

            <tbody>
              {filteredArticles.map((article) => (
                <tr key={article.id}>
                  <td>
                    <div className="gs-journal-article-title">
                      <strong>{article.title}</strong>
                      <span>{article.subtitle}</span>
                    </div>
                  </td>
                  <td>{article.category}</td>
                  <td>{article.date}</td>
                  <td>
                    <span
                      className={`gs-journal-status ${
                        article.status === "پیش‌نویس"
                          ? "draft"
                          : article.status === "در بازبینی"
                          ? "review"
                          : "published"
                      }`}
                    >
                      <span className="gs-journal-status-dot" />
                      {article.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredArticles.length === 0 && (
                <tr>
                  <td colSpan="4" className="gs-journal-empty">
                    مقاله‌ای در این وضعیت وجود ندارد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Journal;
