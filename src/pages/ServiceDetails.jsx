import React from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClipboard,
  FiClock,
  FiHeadphones,
  FiMapPin,
  FiPenTool,
  FiSettings,
  FiShield,
  FiStar,
  FiTool,
} from "react-icons/fi";

import "./ServiceDetails.css";

const servicesData = {
  1: {
    title: "کابینت آشپزخانه",
    subtitle: "طراحی و اجرای کابینت متناسب با فضای شما",
    description:
      "طراحی و اجرای انواع کابینت مدرن و کلاسیک با متریال درجه یک و طراحی متناسب با فضای آشپزخانه شما.",
    image: "/baner22.png",
    icon: <FiClipboard />,
    features: [
      "طراحی متناسب با ابعاد و چیدمان آشپزخانه",
      "انتخاب متریال و رنگ بر اساس سلیقه و بودجه",
      "ساخت و نصب با دقت و کیفیت",
      "توجه به جزئیات و کاربردی بودن فضا",
    ],
  },
  2: {
    title: "کمد دیواری و کمد لباس",
    subtitle: "استفاده هوشمندانه از فضای ذخیره‌سازی",
    description:
      "طراحی و ساخت انواع کمد دیواری، کمد لباس و فضاهای ذخیره‌سازی با بهترین متریال.",
    image: "/komod.jpg",
    icon: <FiTool />,
    features: [
      "طراحی بر اساس ابعاد فضای موردنظر",
      "تقسیم‌بندی کاربردی فضای داخلی کمد",
      "انتخاب طرح و متریال هماهنگ با دکوراسیون",
      "ساخت و نصب متناسب با نیاز شما",
    ],
  },
  3: {
    title: "دکوراسیون چوبی",
    subtitle: "جزئیات چوبی برای فضایی گرم و هماهنگ",
    description:
      "اجرای دکوراسیون داخلی، دیوارپوش، قفسه‌بندی و طراحی فضاهای خاص و کاربردی.",
    image: "/televizion.jpg",
    icon: <FiPenTool />,
    features: [
      "طراحی دیوارپوش و المان‌های چوبی",
      "ساخت قفسه‌ها و فضاهای کاربردی",
      "هماهنگی طرح با سبک دکوراسیون داخلی",
      "توجه به کیفیت اجرا و جزئیات نهایی",
    ],
  },
  4: {
    title: "جزیره آشپزخانه",
    subtitle: "ترکیبی از زیبایی و کارایی در آشپزخانه",
    description:
      "طراحی و ساخت جزیره آشپزخانه با سبک منحصربه‌فرد و هماهنگ با فضای داخلی منزل.",
    image: "/baner88.png",
    icon: <FiSettings />,
    features: [
      "طراحی متناسب با فضای آشپزخانه",
      "انتخاب ابعاد و چیدمان کاربردی",
      "هماهنگی با کابینت‌ها و دکوراسیون",
      "ساخت و اجرای متناسب با طرح نهایی",
    ],
  },
};

const processSteps = [
  {
    number: "۱",
    title: "مشاوره",
    description: "بررسی نیازها و خواسته‌های شما",
    icon: <FiHeadphones />,
  },
  {
    number: "۲",
    title: "بازدید و اندازه‌گیری",
    description: "بررسی دقیق فضای پروژه",
    icon: <FiMapPin />,
  },
  {
    number: "۳",
    title: "طراحی",
    description: "ارائه طرح متناسب با سلیقه شما",
    icon: <FiPenTool />,
  },
  {
    number: "۴",
    title: "ساخت و اجرا",
    description: "اجرای پروژه با دقت و کیفیت",
    icon: <FiSettings />,
  },
];

export default function ServiceDetails() {
  const { id } = useParams();
  const service = servicesData[id];

  if (!service) {
    return (
      <main className="service-details-page" dir="rtl">
        <Header />
        <section className="service-details-not-found">
          <h1>خدمت موردنظر پیدا نشد</h1>
          <Link to="/Services" className="service-details-button">
            بازگشت به خدمات
            <FiArrowLeft />
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="service-details-page" dir="rtl">
      <Header />

      {/* بنر معرفی خدمت */}
      <section className="service-details-hero">
        <div className="service-details-container service-details-hero__inner">
          <div className="service-details-hero__content">
            <Link to="/Services" className="service-details-back">
              <FiArrowLeft />
              بازگشت به خدمات
            </Link>

            <div className="service-details-hero__icon">{service.icon}</div>

            <h1>{service.title}</h1>
            <h2>{service.subtitle}</h2>
            <p>{service.description}</p>

            <Link to="/contact" className="service-details-button">
              درخواست مشاوره
              <FiArrowLeft />
            </Link>
          </div>

          <div className="service-details-hero__image">
            <img src={service.image} alt={service.title} />
          </div>
        </div>
      </section>

      {/* معرفی و ویژگی‌های خدمت */}
      <section className="service-details-container service-details-overview">
        <div className="service-details-overview__text">
          <span className="service-details-eyebrow">خدمات کابینت سبز</span>
          <h2>طراحی متناسب با نیاز و فضای شما</h2>
          <p>{service.description}</p>
          <p>
            در کابینت سبز، تلاش می‌کنیم هر پروژه با توجه به فضای موجود، نیازهای
            شما و سبک موردنظرتان طراحی و اجرا شود. برای شروع، می‌توانید با
            کارشناسان ما مشورت کنید.
          </p>
        </div>

        <div className="service-details-features">
          <h3>ویژگی‌های خدمت</h3>
          <ul>
            {service.features.map((feature) => (
              <li key={feature}>
                <FiCheckCircle />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* مراحل انجام پروژه */}
      <section className="service-details-process">
        <div className="service-details-container">
          <div className="service-details-section-heading">
            <span>از ایده تا اجرا</span>
            <h2>مراحل انجام پروژه</h2>
            <p>از اولین مشاوره تا اجرای نهایی، همراه شما هستیم.</p>
          </div>

          <div className="service-details-process__grid">
            {processSteps.map((step) => (
              <article className="service-details-process__item" key={step.number}>
                <div className="service-details-process__icon">{step.icon}</div>
                <span className="service-details-process__number">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* مزیت‌های انتخاب کابینت سبز */}
      <section className="service-details-container service-details-benefits">
        <div className="service-details-section-heading">
          <span>چرا کابینت سبز؟</span>
          <h2>همراه مطمئن شما در اجرای پروژه</h2>
        </div>

        <div className="service-details-benefits__grid">
          <article>
            <FiShield />
            <h3>کیفیت در اجرا</h3>
            <p>توجه به کیفیت متریال و جزئیات اجرای پروژه</p>
          </article>

          <article>
            <FiStar />
            <h3>طراحی اختصاصی</h3>
            <p>توجه به سلیقه و نیازهای هر مشتری</p>
          </article>

          <article>
            <FiClock />
            <h3>زمان‌بندی مشخص</h3>
            <p>برنامه‌ریزی مراحل کار با هماهنگی شما</p>
          </article>

          <article>
            <FiHeadphones />
            <h3>مشاوره و پشتیبانی</h3>
            <p>همراهی و پاسخ‌گویی در مسیر انجام پروژه</p>
          </article>
        </div>
      </section>

      {/* بنر پایانی */}
      <section className="service-details-container service-details-cta">
        <img src="/baner44.png" alt="" aria-hidden="true" />

        <div className="service-details-cta__content">
          <h2>برای شروع پروژه {service.title} آماده‌اید؟</h2>
          <p>برای دریافت مشاوره و بررسی جزئیات پروژه با ما در ارتباط باشید.</p>
          <Link to="/contact" className="service-details-button">
            درخواست مشاوره
            <FiArrowLeft />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}