import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FiHome,
  FiArrowLeft,
  FiHeadphones,
  FiPenTool,
  FiSettings,
  FiStar,
} from "react-icons/fi";

import "./About.css";

const reasons = [
  {
    icon: <FiStar />,
    title: "کیفیت بی‌نظیر متریال",
    description: "استفاده از بهترین متریال و یراق‌آلات معتبر",
  },
  {
    icon: <FiSettings />,
    title: "اجرای دقیق و حرفه‌ای",
    description: "با تیم متخصص و مجرب",
  },
  {
    icon: <FiPenTool />,
    title: "طراحی اختصاصی",
    description: "متناسب با سلیقه و فضای شما",
  },
  {
    icon: <FiHeadphones />,
    title: "خدمات پس از فروش",
    description: "پشتیبانی واقعی، حتی پس از اجرا",
  },
];

export default function About() {
  return (
    <main className="about-page" dir="rtl">
      <Header />

      {/* بخش اول: درباره ما */}

      <section className="about-hero">

        <div
          className="about-hero__content"
          style={{ "--about-branch": 'url("/shakhe031.png")' }}
        >

          <p className="about-eyebrow">
            زیبایی در جزئیات، ماندگاری در کیفیت
          </p>

          <h1>
            درباره کابینت <span>سبز</span>
          </h1>

          <h2>
            داستان تعهد، کیفیت و زیبایی
          </h2>

          <div className="about-title-rule"></div>

          <p className="about-hero__description">
            ما در کابینت سبز با سال‌ها تجربه در طراحی و ساخت
            کابینت‌های مدرن و کلاسیک، تلاش می‌کنیم تا فضایی زیبا،
            کاربردی و ماندگار برای شما خلق کنیم.
          </p>

          <a className="about-button" href="/contact">

            <FiArrowLeft />

            <span>تماس با ما</span>

          </a>

        </div>

        <div className="about-hero__image">

          <img
            src="/baner22.png"
            alt="آشپزخانه مدرن با کابینت‌های چوبی و سبز"
          />

        </div>

      </section>

      {/* بخش دوم: معرفی مؤسس و متخصص مجموعه */}

      <section className="about-founder about-container">
        <div className="about-founder__content">
          <span className="about-section-kicker">
            آشنایی با مؤسس مجموعه
          </span>

          <h2>علیرضا دشتی</h2>

          <h3>مؤسس و متخصص مجموعه چوب سبز</h3>

          <p>
            من علیرضا دشتی هستم؛ فعال و متخصص حوزه صنایع چوب و ساخت مصنوعات
            چوبی. فعالیت حرفه‌ای خود را از سال ۱۳۹۰ آغاز کرده‌ام و طی بیش از
            یک دهه فعالیت مستمر، تجربه ارزشمندی در زمینه طراحی و اجرای کابینت
            و ساخت اکسسوری‌های چوبی به دست آورده‌ام.
          </p>

          <p>
            دارای مدرک کارشناسی مهندسی صنایع چوب و کاغذ هستم و در حال ادامه
            تحصیل در مقطع کارشناسی ارشد می‌باشم.
          </p>

          <p>
            در کنار فعالیت اجرایی، به‌عنوان دبیر رشته صنایع چوب در هنرستان
            نیز مشغول به تدریس هستم. این تجربه باعث شده دانش تخصصی و مهارت‌های
            عملی را در کنار یکدیگر به کار بگیرم و همواره به دنبال یادگیری،
            پیشرفت و استفاده از روش‌های نوین در این حرفه باشم.
          </p>

          <p>
            در مجموعه چوب سبز تلاش می‌کنم با تکیه بر دانش تخصصی، تجربه عملی
            و توجه به جزئیات، محصولاتی باکیفیت، زیبا، کاربردی و متناسب با
            نیاز و سلیقه مشتریان ارائه دهم.
          </p>

          <div className="about-founder__motto">
            چوب سبز؛ تلفیق دانش، تجربه و هنر در صنعت چوب
          </div>
        </div>

        <div className="about-founder__visual">
          <div className="about-founder__portrait">
            <img
              src="/alireza-dashti.jpg"
              alt="علیرضا دشتی، مؤسس و متخصص مجموعه چوب سبز"
            />
          </div>

          <div className="about-founder__certificate">
            <div className="about-founder__certificate-heading">
              <span>مدرک تحصیلی</span>
              <span>کارشناسی مهندسی صنایع چوب و کاغذ</span>
            </div>

            <img
              src="/admin-certificate.jpg"
              alt="مدرک تحصیلی علیرضا دشتی"
            />
          </div>
        </div>
      </section>





      {/* بخش دوم: از ایده تا اجرا */}

      <section className="about-story about-container">

        <div className="about-story__copy">

          <span className="about-section-kicker">
            داستان ما <b>›</b>
          </span>

          <h2>
            از ایده تا اجرای رویاها
          </h2>

          <p>
            کابینت سبز با هدف ارائه بهترین خدمات کابینت‌سازی
            و دکوراسیون چوبی، فعالیت خود را آغاز کرده است.
            ما باور داریم که کیفیت، خلاقیت و رضایت مشتری،
            رمز موفقیت ماست.
          </p>

          <p>
            با تکیه بر دانش به‌روز، استفاده از متریال باکیفیت
            و تیمی متخصص، همواره در کنار شما هستیم تا خانه‌ای
            زیبا و دلنشین داشته باشید.
          </p>

        </div>

        <div className="about-story__image">

          <img
            src="/baner22.png"
            alt="نمایی از آشپزخانه و کابینت‌های اجراشده"
          />

        </div>

      </section>


      {/* بخش سوم: چرا کابینت سبز؟ */}

      <section className="about-reasons about-container">

        <div className="about-section-heading">

          <span></span>

          <h2>
            چرا کابینت سبز؟
          </h2>

          <span></span>

        </div>

        <div className="about-reasons__grid">

          {reasons.map((item) => (

            <article
              className="about-reason-card"
              key={item.title}
            >

              <div className="about-reason-card__icon">
                {item.icon}
              </div>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.description}
              </p>

            </article>

          ))}

        </div>

      </section>


      {/* بخش چهارم: تلاش برای خلق بهترین‌ها */}

      <section className="about-craft">

        <picture className="about-craft__background">
          
  <source
    media="(max-width: 380px)"
    srcSet="/baner55.png"
  />

  <img
    src="/baner33.png"
    alt="استادکار در حال ساخت و پرداخت قطعات چوبی"
  />
</picture>

        <div className="about-craft__overlay"></div>

        <div className="about-craft__content">

          <span className="about-section-kicker">
            تعهد ما به کیفیت
          </span>

          <h2>
            تلاش برای خلق بهترین‌ها
          </h2>

          <p>
            در کابینت سبز، کیفیت تنها یک شعار نیست؛ بلکه یک
            تعهد همیشگی است. ما با بهره‌گیری از تجهیزات مدرن
            و نیروی متخصص، هر پروژه را با دقت و وسواس بالا
            اجرا می‌کنیم تا رضایت شما تضمین شود.
          </p>

          <a
            className="about-button about-button--small"
            href="/portfolio"
          >
            <FiArrowLeft />
            <span>مشاهده نمونه‌کارها</span>
          </a>

        </div>

      </section>


      {/* بخش پنجم: دریافت مشاوره */}

      <section className="about-cta about-container">

        <img
          src="/baner44.png"
          alt=""
          aria-hidden="true"
        />

        <div className="about-cta__overlay"></div>

        <div className="about-cta__content">

          <h2>
            برای دریافت مشاوره و ثبت سفارش،
            همین حالا اقدام کنید.
          </h2>

          <a
            className="about-button about-button--large"
            href="/contact"
          >
            <FiArrowLeft />
            <span>درخواست مشاوره</span>
          </a>

        </div>

      </section>
      <Footer />

    </main>
  );
}