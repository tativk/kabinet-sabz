
import React, { useMemo, useState } from "react";
import { Plus, ChevronLeft, Check } from "lucide-react";
import "./FAQ.css";

const initialQuestions = [
  {
    id: 1,
    question: "چگونه رنگ کابینت را انتخاب کنم؟",
    category: "رنگ و متریال",
    answer: "از کاتالوگ رنگ، نمونه‌ها را مقایسه کنید.",
    order: 1,
    status: "منتشر شده",
  },
  {
    id: 2,
    question: "بازدید اولیه چگونه هماهنگ می‌شود؟",
    category: "خدمات",
    answer: "پس از ثبت درخواست، کارشناسان برای هماهنگی بازدید با شما تماس می‌گیرند.",
    order: 2,
    status: "منتشر شده",
  },
  {
    id: 3,
    question: "سفارش را از کجا پیگیری کنم؟",
    category: "ارسال",
    answer: "برای پیگیری سفارش می‌توانید با واحد پشتیبانی تماس بگیرید.",
    order: 3,
    status: "منتشر شده",
  },
  {
    id: 4,
    question: "چطور وارد حسابم شوم؟",
    category: "حساب",
    answer: "از طریق گزینه ورود در سایت و با اطلاعات حساب خود وارد شوید.",
    order: 4,
    status: "منتشر شده",
  },
  {
    id: 5,
    question: "برای فضای کم‌نور کدام روکش مناسب است؟",
    category: "رنگ و متریال",
    answer: "معمولاً رنگ‌های روشن و روکش‌های با بازتاب ملایم نور انتخاب مناسبی هستند.",
    order: 5,
    status: "پیش‌نویس",
  },
];

const categories = [
  "همه موضوع‌ها",
  "خدمات",
  "رنگ و متریال",
  "خرید",
  "ارسال",
  "حساب",
  "پوشش دیوار",
];

function FAQ() {
  const [questions, setQuestions] = useState(initialQuestions);
  const [activeCategory, setActiveCategory] = useState("همه موضوع‌ها");
  const [activeId, setActiveId] = useState(1);
  const [saved, setSaved] = useState(false);

  const activeQuestion = questions.find((item) => item.id === activeId);

  const visibleQuestions = useMemo(() => {
    if (activeCategory === "همه موضوع‌ها") return questions;
    return questions.filter((item) => item.category === activeCategory);
  }, [questions, activeCategory]);

  const updateActiveQuestion = (field, value) => {
    setQuestions((current) =>
      current.map((item) =>
        item.id === activeId ? { ...item, [field]: value } : item
      )
    );
    setSaved(false);
  };

  const addQuestion = () => {
    const newQuestion = {
      id: Date.now(),
      question: "پرسش جدید",
      category: "خدمات",
      answer: "",
      order: questions.length + 1,
      status: "پیش‌نویس",
    };

    setQuestions((current) => [...current, newQuestion]);
    setActiveId(newQuestion.id);
    setActiveCategory("همه موضوع‌ها");
    setSaved(false);
  };

  const saveAnswer = () => {
    setSaved(true);
  };

  return (
    <div className="gs-faq" dir="rtl">
      <div className="gs-faq-heading">
        <div>
          <h1>پرسش‌های متداول</h1>
          <p>
            پاسخ‌های سایت را مطابق موضوعی که مشتری جست‌وجو می‌کند مرتب کنید.
          </p>
        </div>

        <button
          type="button"
          className="gs-faq-add-button"
          onClick={addQuestion}
        >
          <Plus size={18} />
          افزودن پرسش
        </button>
      </div>

      <div className="gs-faq-filters">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={`gs-faq-filter ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gs-faq-layout">
        <section className="gs-faq-editor-card">
          <h2>ویرایش پاسخ</h2>

          {activeQuestion ? (
            <>
              <div className="gs-faq-form">
                <div className="gs-faq-field">
                  <label htmlFor="faq-question">پرسش</label>
                  <input
                    id="faq-question"
                    value={activeQuestion.question}
                    onChange={(event) =>
                      updateActiveQuestion("question", event.target.value)
                    }
                  />
                </div>

                <div className="gs-faq-field">
                  <label htmlFor="faq-category">موضوع</label>
                  <select
                    id="faq-category"
                    value={activeQuestion.category}
                    onChange={(event) =>
                      updateActiveQuestion("category", event.target.value)
                    }
                  >
                    {categories
                      .filter((item) => item !== "همه موضوع‌ها")
                      .map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="gs-faq-field">
                  <label htmlFor="faq-answer">پاسخ</label>
                  <textarea
                    id="faq-answer"
                    rows="3"
                    value={activeQuestion.answer}
                    onChange={(event) =>
                      updateActiveQuestion("answer", event.target.value)
                    }
                  />
                </div>

                <div className="gs-faq-field">
                  <label htmlFor="faq-order">ترتیب نمایش</label>
                  <input
                    id="faq-order"
                    type="number"
                    min="1"
                    value={activeQuestion.order}
                    onChange={(event) =>
                      updateActiveQuestion(
                        "order",
                        Math.max(1, Number(event.target.value))
                      )
                    }
                  />
                </div>

                <div className="gs-faq-field">
                  <label htmlFor="faq-status">وضعیت انتشار</label>
                  <select
                    id="faq-status"
                    value={activeQuestion.status}
                    onChange={(event) =>
                      updateActiveQuestion("status", event.target.value)
                    }
                  >
                    <option value="منتشر شده">منتشر شده</option>
                    <option value="پیش‌نویس">پیش‌نویس</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                className="gs-faq-save-button"
                onClick={saveAnswer}
              >
                <Check size={17} />
                {saved ? "پاسخ ثبت شد" : "ذخیره پاسخ"}
              </button>

              {saved && (
                <p className="gs-faq-save-note">
                  تغییرات در همین پیش‌نمایش ثبت شد.
                </p>
              )}
            </>
          ) : (
            <p className="gs-faq-no-selection">
              برای ویرایش، یکی از پرسش‌ها را انتخاب کنید.
            </p>
          )}
        </section>

        <section className="gs-faq-list-card">
          <div className="gs-faq-list-heading">
            <h2>پرسش‌های سایت</h2>
            <span>ترتیب نمایش</span>
          </div>

          <div className="gs-faq-question-list">
            {[...visibleQuestions]
              .sort((a, b) => a.order - b.order)
              .map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`gs-faq-question-item ${
                    activeId === item.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveId(item.id);
                    setSaved(false);
                  }}
                >
                  <span className="gs-faq-question-copy">
                    <strong>{item.question}</strong>
                    <small>{item.category}</small>
                  </span>
                  <ChevronLeft size={18} />
                </button>
              ))}

            {visibleQuestions.length === 0 && (
              <div className="gs-faq-empty">
                پرسشی در این موضوع ثبت نشده است.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default FAQ;
