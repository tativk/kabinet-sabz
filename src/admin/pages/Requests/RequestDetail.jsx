
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Check,
  ChevronLeft,
  FileText,
  Image as ImageIcon,
  Palette,
  CalendarDays,
  UserRound,
  Ruler,
  ClipboardList,
} from "lucide-react";
import "./RequestDetail.css";

const initialStages = [
  {
    id: 1,
    title: "دریافت درخواست",
    description: "فرم و دو تصویر آشپزخانه ثبت شد.",
    date: "۱۸ آذر",
    status: "completed",
  },
  {
    id: 2,
    title: "بررسی اولیه",
    description: "مشاور با مشتری تماس گرفت.",
    date: "۱۹ آذر",
    status: "completed",
  },
  {
    id: 3,
    title: "تکمیل اطلاعات",
    description: "ابعاد تقریبی و رنگ دلخواه به پرونده اضافه شد.",
    date: "۲۰ آذر",
    status: "completed",
  },
  {
    id: 4,
    title: "هماهنگی بازدید",
    description: "زمان بازدید برای اندازه‌گیری نهایی تعیین شد.",
    date: "۲۱ آذر",
    status: "current",
  },
  {
    id: 5,
    title: "برآورد هزینه",
    description: "پس از ثبت نتیجه بازدید.",
    date: "مرحله بعد",
    status: "pending",
  },
];

const stageOptions = [
  "دریافت درخواست",
  "بررسی اولیه",
  "تکمیل اطلاعات",
  "هماهنگی بازدید",
  "برآورد هزینه",
];

function RequestDetail() {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const [stages, setStages] = useState(initialStages);
  const [nextStage, setNextStage] = useState("برآورد هزینه");
  const [activeTab, setActiveTab] = useState("history");
  const [saved, setSaved] = useState(false);

  const currentStageIndex = stages.findIndex(
    (stage) => stage.status === "current"
  );

  const handleStageChange = () => {
    const selectedIndex = stageOptions.indexOf(nextStage);

    setStages((previousStages) =>
      previousStages.map((stage, index) => ({
        ...stage,
        status:
          index < selectedIndex
            ? "completed"
            : index === selectedIndex
            ? "current"
            : "pending",
      }))
    );

    setSaved(true);
  };

  return (
    <div className="gs-admin-request-detail" dir="rtl">
      <div className="gs-request-detail-heading">
        <div>
          <h1>پرونده پروژه {requestId || "۱۰۴۲"}</h1>
          <p>لیلا نوری / کابینت مدرن / آشپزخانه ۱۸ مترمربعی</p>
        </div>

        <button
          className="gs-detail-back"
          type="button"
          onClick={() => navigate("/admin/requests")}
        >
          <ChevronLeft size={18} />
          بازگشت به درخواست‌ها
        </button>
      </div>

      <div className="gs-request-detail-tabs">
        <button
          type="button"
          className={activeTab === "history" ? "active" : ""}
          onClick={() => setActiveTab("history")}
        >
          تاریخچه پرونده
        </button>

        <button
          type="button"
          className={activeTab === "description" ? "active" : ""}
          onClick={() => setActiveTab("description")}
        >
          شرح و پیوست‌ها
        </button>

        <button
          type="button"
          className={activeTab === "color" ? "active" : ""}
          onClick={() => setActiveTab("color")}
        >
          رنگ و پروژه مرجع
        </button>
      </div>

      <div className="gs-request-detail-layout">
        <aside className="gs-request-info-card">
          <img
            className="gs-request-project-image"
            src="/images/Portfolio/portfolio-project-kitchen-modern.jpg"
            alt="تصویر نمونه آشپزخانه"
          />

          <h2>مشخصات پرونده</h2>

          <div className="gs-request-info-row">
            <span>
              <ClipboardList size={16} />
              خدمت
            </span>
            <strong>طراحی کابینت مدرن</strong>
          </div>

          <div className="gs-request-info-row">
            <span>
              <Ruler size={16} />
              متراژ تقریبی
            </span>
            <strong>۱۸ مترمربع</strong>
          </div>

          <div className="gs-request-info-row">
            <span>
              <Palette size={16} />
              رنگ انتخابی
            </span>
            <strong>زیتونی آرام / DEMO-01</strong>
          </div>

          <div className="gs-request-info-row">
            <span>
              <UserRound size={16} />
              مسئول پیگیری
            </span>
            <strong>سارا رضایی</strong>
          </div>

          <div className="gs-request-info-row">
            <span>
              <CalendarDays size={16} />
              تاریخ ثبت
            </span>
            <strong>۱۸ آذر ۱۴۰۵</strong>
          </div>

          <div className="gs-request-next-stage">
            <label htmlFor="request-next-stage">مرحله بعد</label>

            <select
              id="request-next-stage"
              value={nextStage}
              onChange={(event) => {
                setNextStage(event.target.value);
                setSaved(false);
              }}
            >
              {stageOptions.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>

          <button
            className="gs-request-save-stage"
            type="button"
            onClick={handleStageChange}
          >
            <Check size={18} />
            ثبت تغییر مرحله
          </button>

          {saved && (
            <p className="gs-request-saved-message">
              مرحله پرونده در همین صفحه به‌روزرسانی شد.
            </p>
          )}
        </aside>

        <section className="gs-request-detail-main">
          {activeTab === "history" && (
            <div className="gs-request-timeline-card">
              <div className="gs-request-section-heading">
                <h2>مسیر رسیدگی</h2>
                <span>پروژه اجرایی</span>
              </div>

              <div className="gs-request-timeline">
                {stages.map((stage, index) => (
                  <div
                    className={`gs-request-timeline-item ${stage.status}`}
                    key={stage.id}
                  >
                    <div className="gs-request-timeline-marker">
                      {stage.status === "completed" ? (
                        <Check size={15} />
                      ) : (
                        <span />
                      )}
                    </div>

                    <div className="gs-request-timeline-content">
                      <h3>{stage.title}</h3>
                      <p>{stage.description}</p>
                    </div>

                    <span className="gs-request-timeline-date">
                      {stage.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "description" && (
            <div className="gs-request-extra-card">
              <div className="gs-request-section-heading">
                <h2>شرح و پیوست‌های پرونده</h2>
                <FileText size={20} />
              </div>

              <h3>توضیحات مشتری</h3>
              <p>
                طراحی آشپزخانه با سبک مدرن، استفاده از رنگ زیتونی و ترکیب
                متریال چوب روشن. فضای کافی برای نگهداری وسایل و نورپردازی
                مناسب در نظر گرفته شود.
              </p>

              <div className="gs-request-attachment">
                <ImageIcon size={20} />
                <span>تصاویر اولیه آشپزخانه</span>
                <strong>۲ تصویر</strong>
              </div>
            </div>
          )}

          {activeTab === "color" && (
            <div className="gs-request-extra-card">
              <div className="gs-request-section-heading">
                <h2>رنگ و پروژه مرجع</h2>
                <Palette size={20} />
              </div>

              <div className="gs-request-selected-color">
                <span className="gs-request-color-swatch" />
                <div>
                  <strong>زیتونی آرام</strong>
                  <p>کد نمونه DEMO-01</p>
                </div>
              </div>

              <h3>پروژه مرجع</h3>
              <p>آشپزخانه مدرن با کابینت زیتونی و صفحه روشن</p>
            </div>
          )}
        </section>
      </div>

      <p className="gs-request-detail-demo-note">
        اطلاعات این پرونده نمونه است؛ تغییر مرحله در حال حاضر فقط در همین
        صفحه نمایش داده می‌شود.
      </p>
    </div>
  );
}

export default RequestDetail;
