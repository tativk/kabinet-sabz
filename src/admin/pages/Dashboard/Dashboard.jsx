
import React from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardList,
  MessageCircle,
  MoreHorizontal,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import "./Dashboard.css";

const stats = [
  {
    title: "درخواست‌های جدید",
    value: "۲۴",
    detail: "نسبت به هفته گذشته",
    change: "+۱۲٪",
    icon: ClipboardList,
    tone: "olive",
  },
  {
    title: "سفارش‌های فعال",
    value: "۱۸",
    detail: "در حال انجام",
    change: "+۸٪",
    icon: CheckCircle2,
    tone: "green",
  },
  {
    title: "مشتریان جدید",
    value: "۳۶",
    detail: "در این ماه",
    change: "+۱۶٪",
    icon: Users,
    tone: "sand",
  },
];

const followUps = [
  {
    id: "GS-1408",
    customer: "نگار محمدی",
    subject: "طراحی کابینت آشپزخانه",
    date: "امروز، ۱۰:۳۰",
    status: "نیازمند بررسی",
    tone: "waiting",
  },
  {
    id: "GS-1407",
    customer: "علی رضایی",
    subject: "سفارش کمد دیواری",
    date: "امروز، ۱۲:۰۰",
    status: "در حال پیگیری",
    tone: "tracking",
  },
  {
    id: "GS-1406",
    customer: "مریم احمدی",
    subject: "مشاوره دکوراسیون",
    date: "فردا، ۰۹:۰۰",
    status: "جدید",
    tone: "new",
  },
  {
    id: "GS-1405",
    customer: "محمد کریمی",
    subject: "ساخت کتابخانه",
    date: "فردا، ۱۱:۳۰",
    status: "تکمیل اطلاعات",
    tone: "complete",
  },
];

const appointments = [
  {
    day: "۱۲",
    month: "آذر",
    title: "جلسه بررسی طرح کابینت",
    customer: "نگار محمدی",
    time: "۱۰:۳۰ تا ۱۱:۳۰",
  },
  {
    day: "۱۲",
    month: "آذر",
    title: "بازدید و اندازه‌گیری",
    customer: "علی رضایی",
    time: "۱۳:۰۰ تا ۱۴:۰۰",
  },
  {
    day: "۱۳",
    month: "آذر",
    title: "مشاوره انتخاب متریال",
    customer: "مریم احمدی",
    time: "۰۹:۰۰ تا ۱۰:۰۰",
  },
];

function PageHeading() {
  return (
    <div className="gs-admin-dashboard-heading">
      <div>
        <span className="gs-admin-dashboard-eyebrow">پنج‌شنبه، ۱۲ آذر ۱۴۰۵</span>
        <h1>روز بخیر، سارا جان</h1>
        <p>اینجا خلاصه‌ای از وضعیت کارگاه و فعالیت‌های امروز را می‌بینی.</p>
      </div>

      <button className="gs-admin-dashboard-primary-btn" type="button">
        <Plus size={18} />
        ثبت درخواست جدید
      </button>
    </div>
  );
}

function WelcomeBanner() {
  return (
    <section className="gs-admin-dashboard-banner">
      <div className="gs-admin-dashboard-banner-content">
        <span>مدیریت هوشمند کارگاه</span>
        <h2>هر پروژه، یک قدم به سوی فضایی زیباتر</h2>
        <p>
          درخواست‌ها، سفارش‌ها و ارتباط با مشتریان را از همین‌جا مدیریت کن.
        </p>
        <button type="button" className="gs-admin-dashboard-banner-link">
          مشاهده درخواست‌ها
          <ArrowLeft size={17} />
        </button>
      </div>
      <div className="gs-admin-dashboard-banner-decoration" aria-hidden="true">
        <span>CHOB SABZ</span>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="gs-admin-dashboard-stats">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <article className="gs-admin-dashboard-stat-card" key={item.title}>
            <div className={`gs-admin-dashboard-stat-icon ${item.tone}`}>
              <Icon size={21} strokeWidth={1.8} />
            </div>

            <div className="gs-admin-dashboard-stat-top">
              <span>{item.title}</span>
              <button type="button" aria-label="گزینه‌های بیشتر">
                <MoreHorizontal size={19} />
              </button>
            </div>

            <div className="gs-admin-dashboard-stat-value">{item.value}</div>

            <div className="gs-admin-dashboard-stat-footer">
              <span>{item.detail}</span>
              <span className="gs-admin-dashboard-stat-change">
                <TrendingUp size={14} />
                {item.change}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function FollowUpsTable() {
  return (
    <section className="gs-admin-dashboard-panel gs-admin-dashboard-followups">
      <div className="gs-admin-dashboard-panel-heading">
        <div>
          <span className="gs-admin-dashboard-panel-kicker">پیگیری‌های مهم</span>
          <h2>صف درخواست‌ها</h2>
        </div>
        <button type="button" className="gs-admin-dashboard-text-link">
          مشاهده همه
          <ArrowUpLeft size={16} />
        </button>
      </div>

      <div className="gs-admin-dashboard-table-wrap">
        <table className="gs-admin-dashboard-table">
          <thead>
            <tr>
              <th>مشتری</th>
              <th>موضوع درخواست</th>
              <th>زمان ثبت</th>
              <th>وضعیت</th>
              <th aria-label="عملیات"></th>
            </tr>
          </thead>
          <tbody>
            {followUps.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="gs-admin-dashboard-customer">
                    <span className="gs-admin-dashboard-customer-avatar">
                      {item.customer.charAt(0)}
                    </span>
                    <div>
                      <strong>{item.customer}</strong>
                      <small>{item.id}</small>
                    </div>
                  </div>
                </td>
                <td>{item.subject}</td>
                <td className="gs-admin-dashboard-date">{item.date}</td>
                <td>
                  <span className={`gs-admin-dashboard-status ${item.tone}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="gs-admin-dashboard-row-action"
                    aria-label={`مشاهده ${item.id}`}
                  >
                    <ArrowLeft size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AppointmentsCard() {
  return (
    <section className="gs-admin-dashboard-panel gs-admin-dashboard-appointments">
      <div className="gs-admin-dashboard-panel-heading">
        <div>
          <span className="gs-admin-dashboard-panel-kicker">برنامه امروز</span>
          <h2>تقویم بازدیدها</h2>
        </div>
        <button
          type="button"
          className="gs-admin-dashboard-calendar-icon"
          aria-label="تقویم"
        >
          <CalendarDays size={19} />
        </button>
      </div>

      <div className="gs-admin-dashboard-appointment-list">
        {appointments.map((item, index) => (
          <article className="gs-admin-dashboard-appointment" key={`${item.title}-${index}`}>
            <div className="gs-admin-dashboard-appointment-date">
              <strong>{item.day}</strong>
              <span>{item.month}</span>
            </div>
            <div className="gs-admin-dashboard-appointment-info">
              <strong>{item.title}</strong>
              <span>{item.customer}</span>
              <small>
                <Clock3 size={13} />
                {item.time}
              </small>
            </div>
          </article>
        ))}
      </div>

      <button type="button" className="gs-admin-dashboard-add-appointment">
        <CalendarCheck size={17} />
        افزودن قرار ملاقات
      </button>
    </section>
  );
}

function Dashboard() {
  return (
    <div className="gs-admin-dashboard">
      <PageHeading />
      <WelcomeBanner />
      <StatsSection />

      <div className="gs-admin-dashboard-lower">
        <FollowUpsTable />
        <AppointmentsCard />
      </div>

      <div className="gs-admin-dashboard-note">
        <MessageCircle size={15} />
        اطلاعات این صفحه در حال حاضر نمونه و نمایشی است.
      </div>
    </div>
  );
}

export default Dashboard;
