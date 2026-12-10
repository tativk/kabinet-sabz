
import React, { useMemo, useState } from "react";
import { FileText, Check, Send } from "lucide-react";
import "./Policies.css";

const initialDocuments = [
  {
    id: 1,
    title: "سیاست تعویض و مرجوعی",
    shortTitle: "تعویض و مرجوعی",
    status: "پیش‌نویس",
    version: "نسخه پیشنهادی",
    sections: [
      {
        title: "۱. شرایط پذیرش درخواست",
        body: "شرایط کالا و استثناها بر اساس متن مصوب فروشگاه ثبت می‌شود.",
      },
      {
        title: "۲. ثبت و پیگیری درخواست",
        body: "مسیر تماس، مدارک لازم و روش پیگیری برای مشتری توضیح داده می‌شود.",
      },
      {
        title: "۳. لغو و بازپرداخت",
        body: "بازه و روش بازپرداخت پس از تأیید از مسئول فروشگاه درج می‌شود.",
      },
    ],
  },
  {
    id: 2,
    title: "روش‌های ارسال",
    shortTitle: "روش‌های ارسال",
    status: "در بازبینی",
    version: "نسخه پیشنهادی",
    sections: [
      {
        title: "۱. روش‌های ارسال سفارش",
        body: "روش‌های ارسال و محدوده خدمات قابل ارائه به مشتری در این بخش توضیح داده می‌شود.",
      },
      {
        title: "۲. زمان آماده‌سازی و تحویل",
        body: "زمان آماده‌سازی و تحویل سفارش با توجه به نوع محصول مشخص می‌شود.",
      },
    ],
  },
  {
    id: 3,
    title: "شرایط استفاده",
    shortTitle: "شرایط استفاده",
    status: "منتشر شده",
    version: "نسخه تأییدشده",
    sections: [
      {
        title: "۱. قوانین استفاده از سایت",
        body: "استفاده از خدمات سایت به معنی پذیرش شرایط و قوانین اعلام‌شده است.",
      },
      {
        title: "۲. مسئولیت کاربران",
        body: "کاربران موظف‌اند اطلاعات صحیح و معتبر در سایت ثبت کنند.",
      },
    ],
  },
  {
    id: 4,
    title: "حریم خصوصی",
    shortTitle: "حریم خصوصی",
    status: "منتشر شده",
    version: "نسخه تأییدشده",
    sections: [
      {
        title: "۱. اطلاعات کاربران",
        body: "اطلاعات ثبت‌شده کاربران مطابق سیاست‌های حریم خصوصی مدیریت می‌شود.",
      },
      {
        title: "۲. نگهداری اطلاعات",
        body: "نحوه نگهداری و استفاده از اطلاعات باید در این قسمت مشخص شود.",
      },
    ],
  },
];

function Policies() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [activeId, setActiveId] = useState(1);
  const [activeTab, setActiveTab] = useState("library");
  const [saved, setSaved] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");

  const activeDocument = documents.find((doc) => doc.id === activeId);

  const visibleDocuments = useMemo(() => {
    if (activeTab === "review") {
      return documents.filter((doc) => doc.status === "در بازبینی");
    }
    return documents;
  }, [documents, activeTab]);

  const updateDocument = (changes) => {
    setDocuments((current) =>
      current.map((doc) =>
        doc.id === activeId ? { ...doc, ...changes } : doc
      )
    );
    setSaved(false);
    setReviewMessage("");
  };

  const updateSection = (sectionIndex, field, value) => {
    const updatedSections = activeDocument.sections.map((section, index) =>
      index === sectionIndex ? { ...section, [field]: value } : section
    );

    updateDocument({ sections: updatedSections });
  };

  const handleSave = () => {
    setSaved(true);
    setReviewMessage("");
  };

  const handleReview = () => {
    updateDocument({ status: "در بازبینی" });
    setSaved(false);
    setReviewMessage("سند برای بازبینی علامت‌گذاری شد.");
  };

  const selectDocument = (document) => {
    setActiveId(document.id);
    setSaved(false);
    setReviewMessage("");
  };

  return (
    <div className="gs-policies" dir="rtl">
      <div className="gs-policies-heading">
        <div>
          <h1>قوانین و سیاست‌ها</h1>
          <p>
            نسخه در حال ویرایش را پیش از انتشار با متن تأییدشده تطبیق دهید.
          </p>
        </div>
      </div>

      <div className="gs-policies-tabs">
        <button
          type="button"
          className={`gs-policies-tab ${
            activeTab === "library" ? "active" : ""
          }`}
          onClick={() => setActiveTab("library")}
        >
          کتابخانه سیاست‌ها
        </button>

        <button
          type="button"
          className={`gs-policies-tab ${
            activeTab === "review" ? "active" : ""
          }`}
          onClick={() => setActiveTab("review")}
        >
          در انتظار بازبینی
        </button>
      </div>

      <div className="gs-policies-layout">
        <section className="gs-policies-editor">
          {activeDocument ? (
            <>
              <div className="gs-policies-editor-heading">
                <h2>{activeDocument.title}</h2>
                <p>{activeDocument.version} / فروشگاه</p>
              </div>

              <div className="gs-policies-document-title">
                <label htmlFor="policy-title">عنوان سند</label>
                <input
                  id="policy-title"
                  value={activeDocument.title}
                  onChange={(event) =>
                    updateDocument({ title: event.target.value })
                  }
                />
              </div>

              <div className="gs-policies-sections">
                {activeDocument.sections.map((section, index) => (
                  <div className="gs-policies-section" key={index}>
                    <input
                      className="gs-policies-section-title"
                      aria-label={`عنوان بند ${index + 1}`}
                      value={section.title}
                      onChange={(event) =>
                        updateSection(index, "title", event.target.value)
                      }
                    />

                    <textarea
                      aria-label={`متن بند ${index + 1}`}
                      rows="2"
                      value={section.body}
                      onChange={(event) =>
                        updateSection(index, "body", event.target.value)
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="gs-policies-editor-bottom">
                <span
                  className={`gs-policies-status ${
                    activeDocument.status === "پیش‌نویس"
                      ? "draft"
                      : activeDocument.status === "در بازبینی"
                      ? "review"
                      : "published"
                  }`}
                >
                  <span className="gs-policies-status-dot" />
                  {activeDocument.status === "پیش‌نویس"
                    ? "منتظر تأیید متن"
                    : activeDocument.status}
                </span>

                <div className="gs-policies-actions">
                  <button
                    type="button"
                    className="gs-policies-save-button"
                    onClick={handleSave}
                  >
                    <Check size={16} />
                    {saved ? "تغییرات ثبت شد" : "ذخیره تغییرات"}
                  </button>

                  <button
                    type="button"
                    className="gs-policies-review-button"
                    onClick={handleReview}
                  >
                    <Send size={16} />
                    ارسال برای بازبینی
                  </button>
                </div>

                {reviewMessage && (
                  <p className="gs-policies-feedback">{reviewMessage}</p>
                )}
              </div>
            </>
          ) : (
            <div className="gs-policies-empty">
              سندی برای نمایش در این بخش وجود ندارد.
            </div>
          )}
        </section>

        <aside className="gs-policies-library">
          <h2>اسناد سایت</h2>

          <div className="gs-policies-document-list">
            {visibleDocuments.map((document) => (
              <button
                type="button"
                key={document.id}
                className={`gs-policies-document ${
                  activeId === document.id ? "active" : ""
                }`}
                onClick={() => selectDocument(document)}
              >
                <span className="gs-policies-document-copy">
                  <strong>{document.shortTitle}</strong>
                  <span
                    className={`gs-policies-status ${
                      document.status === "پیش‌نویس"
                        ? "draft"
                        : document.status === "در بازبینی"
                        ? "review"
                        : "published"
                    }`}
                  >
                    <span className="gs-policies-status-dot" />
                    {document.status}
                  </span>
                </span>

                <FileText size={20} />
              </button>
            ))}

            {visibleDocuments.length === 0 && (
              <div className="gs-policies-empty-list">
                سندی در انتظار بازبینی نیست.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Policies;
