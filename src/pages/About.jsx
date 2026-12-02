import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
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
  const [page, setPage] = React.useState({});
  const text = (key, fallback) => page[key]?.trim() || fallback;
  const [photos, setPhotos] = React.useState({});

  React.useEffect(() => {
    const controller = new AbortController();
    async function loadPage() {
      try {
        const response = await fetch(process.env.REACT_APP_ABOUT_API_URL || (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000/api/v1/about/" : "/api/v1/about/"), {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        const imageUrl = (path) =>
          path ? new URL(path, response.url).href : null;
        setPage(data);
        setPhotos({
          founder: imageUrl(data.founder_photo),
          hero_image: imageUrl(data.hero_image),
          story_image: imageUrl(data.story_image),
          craft_image: imageUrl(data.craft_image),
          cta_image: imageUrl(data.cta_image),
          certificate: imageUrl(data.certificate_image),
        });
      } catch (error) {
        if (error.name !== "AbortError")
          console.warn("اطلاعات درباره ما دریافت نشدند.", error);
      }
    }
    loadPage();
    return () => controller.abort();
  }, []);
  return (
    <main className="about-page" dir="rtl">
      <Header />

      {/* بخش اول: درباره ما */}

      <section className="about-hero">
        <div
          className="about-hero__content"
          style={{ "--about-branch": 'url("/shakhe031.png")' }}
        >
          <p className="about-eyebrow">{text("hero_eyebrow", "زیبایی در جزئیات، ماندگاری در کیفیت")}</p>

          <h1>
            {text("hero_title", "درباره کابینت سبز") === "درباره کابینت سبز" ? <>درباره کابینت <span>سبز</span></> : page.hero_title}
          </h1>

          <h2>{text("hero_subtitle", "داستان تعهد، کیفیت و زیبایی")}</h2>

          <div className="about-title-rule"></div>

          <p className="about-hero__description">{text("body", "ما در کابینت سبز با سال‌ها تجربه در طراحی و ساخت کابینت‌های مدرن و کلاسیک، تلاش می‌کنیم تا فضایی زیبا، کاربردی و ماندگار برای شما خلق کنیم.")}</p>

          <a className="about-button" href="/Portfolio">
            <FiArrowLeft />

            <span>مشاهده نمونه‌کارها</span>
          </a>
        </div>

        <div className="about-hero__image">
          <img
            src={photos.hero_image || "/baner22.png"} onError={() => photos.hero_image && setPhotos(prev => ({...prev, hero_image: null}))}
            alt="آشپزخانه مدرن با کابینت‌های چوبی و سبز"
          />
        </div>
      </section>

      {/* بخش دوم: معرفی مؤسس و متخصص مجموعه */}

      <section className="about-founder about-container">
        <div className="about-founder__content">
          <span className="about-section-kicker">{text("founder_label", "آشنایی با مؤسس مجموعه")}</span>

          <h2>{text("founder_name", "علیرضا دشتی")}</h2>

          <h3>{text("founder_role", "مؤسس و متخصص مجموعه چوب سبز")}</h3>

          {text("founder_bio", "من علیرضا دشتی هستم؛ فعال و متخصص حوزه صنایع چوب و ساخت مصنوعات چوبی. فعالیت حرفه‌ای خود را از سال ۱۳۹۰ آغاز کرده‌ام و طی بیش از یک دهه فعالیت مستمر، تجربه ارزشمندی در زمینه طراحی و اجرای کابینت و ساخت اکسسوری‌های چوبی به دست آورده‌ام.\n\nدارای مدرک کارشناسی مهندسی صنایع چوب و کاغذ هستم و در حال ادامه تحصیل در مقطع کارشناسی ارشد می‌باشم.\n\nدر کنار فعالیت اجرایی، به‌عنوان دبیر رشته صنایع چوب در هنرستان نیز مشغول به تدریس هستم. این تجربه باعث شده دانش تخصصی و مهارت‌های عملی را در کنار یکدیگر به کار بگیرم و همواره به دنبال یادگیری، پیشرفت و استفاده از روش‌های نوین در این حرفه باشم.\n\nدر مجموعه چوب سبز تلاش می‌کنم با تکیه بر دانش تخصصی، تجربه عملی و توجه به جزئیات، محصولاتی باکیفیت، زیبا، کاربردی و متناسب با نیاز و سلیقه مشتریان ارائه دهم.").split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}

          <div className="about-founder__motto">{text("founder_motto", "چوب سبز؛ تلفیق دانش، تجربه و هنر در صنعت چوب")}</div>
        </div>

        <div className="about-founder__visual">
          <div className="about-founder__portrait">
            <img
              src={photos.founder || "/alireza-dashti.jpg"}
              onError={() => {
                if (photos.founder)
                  setPhotos((prev) => ({ ...prev, founder: null }));
              }}
              alt={text("founder_name", "علیرضا دشتی")}
            />
          </div>

          <div className="about-founder__certificate">
            <div className="about-founder__certificate-heading">
              <span>{text("certificate_label", "مدرک تحصیلی")}</span>
              <span>{text("certificate_title", "کارشناسی مهندسی صنایع چوب و کاغذ")}</span>
            </div>

            <img
              src={photos.certificate || "/admin-certificate.jpg"}
              onError={() => {
                if (photos.certificate)
                  setPhotos((prev) => ({ ...prev, certificate: null }));
              }}
              alt={`مدرک تحصیلی ${text("founder_name", "علیرضا دشتی")}`}
            />
          </div>
        </div>
      </section>

      {/* بخش دوم: از ایده تا اجرا */}

      <section className="about-story about-container">
        <div className="about-story__copy">
          <span className="about-section-kicker">
            {text("story_label", "داستان ما")} <b>›</b>
          </span>

          <h2>{text("story_title", "از ایده تا اجرای رویاها")}</h2>

          {text("story_body", "کابینت سبز با هدف ارائه بهترین خدمات کابینت‌سازی و دکوراسیون چوبی، فعالیت خود را آغاز کرده است. ما باور داریم که کیفیت، خلاقیت و رضایت مشتری، رمز موفقیت ماست.\n\nبا تکیه بر دانش به‌روز، استفاده از متریال باکیفیت و تیمی متخصص، همواره در کنار شما هستیم تا خانه‌ای زیبا و دلنشین داشته باشید.").split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>

        <div className="about-story__image">
          <img
            src={photos.story_image || "/baner22.png"} onError={() => photos.story_image && setPhotos(prev => ({...prev, story_image: null}))}
            alt="نمایی از آشپزخانه و کابینت‌های اجراشده"
          />
        </div>
      </section>

      <section className="about-container" aria-label="حوزه فعالیت">
        <h2>حوزه فعالیت</h2>
        <a className="about-button" href="/Services">خدمات سفارشی</a>
        <a className="about-button" href="/Products">محصولات چوبی</a>
      </section>

      {/* بخش سوم: چرا کابینت سبز؟ */}

      <section className="about-reasons about-container">
        <div className="about-section-heading">
          <span></span>

          <h2>{text("values_title", "چرا کابینت سبز؟")}</h2>

          <span></span>
        </div>

        <div className="about-reasons__grid">
          {reasons.map((item, index) => (
            <article className="about-reason-card" key={item.title}>
              <div className="about-reason-card__icon">{item.icon}</div>

              <h3>{text(`value_${index + 1}_title`, item.title)}</h3>

              <p>{text(`value_${index + 1}_description`, item.description)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* بخش چهارم: تلاش برای خلق بهترین‌ها */}

      <section className="about-craft">
        <picture className="about-craft__background">
          <source media="(max-width: 380px)" srcSet={photos.craft_image || "/baner55.png"} />

          <img
            src={photos.craft_image || "/baner33.png"} onError={() => photos.craft_image && setPhotos(prev => ({...prev, craft_image: null}))}
            alt="استادکار در حال ساخت و پرداخت قطعات چوبی"
          />
        </picture>

        <div className="about-craft__overlay"></div>

        <div className="about-craft__content">
          <span className="about-section-kicker">{text("craft_label", "تعهد ما به کیفیت")}</span>

          <h2>{text("craft_title", "تلاش برای خلق بهترین‌ها")}</h2>

          {text("craft_body", "در کابینت سبز، کیفیت تنها یک شعار نیست؛ بلکه یک تعهد همیشگی است. ما با بهره‌گیری از تجهیزات مدرن و نیروی متخصص، هر پروژه را با دقت و وسواس بالا اجرا می‌کنیم تا رضایت شما تضمین شود.").split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}

          <a className="about-button about-button--small" href="/portfolio">
            <FiArrowLeft />
            <span>مشاهده نمونه‌کارها</span>
          </a>
        </div>
      </section>

      {/* بخش پنجم: دریافت مشاوره */}

      <section className="about-cta about-container">
        <img src={photos.cta_image || "/baner44.png"} onError={() => photos.cta_image && setPhotos(prev => ({...prev, cta_image: null}))} alt="" aria-hidden="true" />

        <div className="about-cta__overlay"></div>

        <div className="about-cta__content">
          <h2>{text("cta_title", "برای دریافت مشاوره و ثبت سفارش، همین حالا اقدام کنید.")}</h2>

          <a className="about-button about-button--large" href="/consultation">
            <FiArrowLeft />
            <span>درخواست مشاوره</span>
          </a>
          <a className="about-button" href="/Portfolio">مشاهده نمونه‌کارها</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
