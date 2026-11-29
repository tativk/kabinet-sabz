// ArticleDetails.jsx
import React, { useId } from "react";
import {
  FiCalendar, FiChevronLeft, FiClock, FiGrid, FiHeadphones,
  FiHome, FiMessageCircle, FiSearch, FiStar,
} from "react-icons/fi";
import { IoLeaf } from "react-icons/io5";
import "./ArticleDetails.css";

/*
  اتصال به Weblog.jsx قبلی:

  ۱. بالای Weblog.jsx این import را اضافه کنید:
  import ArticleDetailPage from "./ArticleDetails";

  ۲. در تابع Weblog، به‌جای <ArticleDetails item={item} /> بنویسید:
  <ArticleDetailPage
    item={item}
    articles={articles}
    categories={categories}
    settings={settings}
    urlFor={blogUrl}
  />

  لینک کارت‌های صفحهٔ اصلی نیازی به تغییر ندارد.
  برای هر مقاله در آرایهٔ articles، مقدار hero: "#" عکس بالای صفحه،
  inside: "#" عکس میان متن و cover: "#" عکس کارت‌هاست.
*/

const fa = (number) => Number(number).toLocaleString("fa-IR");
const categoryKeys = ["decor", "tips", "wood", "buying", "styles"];

// تا زمان جایگزینی #، جای عکس خالی می‌ماند و درخواست تصویر ارسال نمی‌شود.
function Photo({ src = "#", alt = "", className = "", priority = false }) {
  return (
    <div className={`ad-photo ${className}`}>
      {src && src !== "#" && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      )}
    </div>
  );
}

function ArticleDate({ date }) {
  return (
    <span className="ad-date">
      <FiCalendar aria-hidden="true" />
      <bdi dir="ltr">{date}</bdi>
    </span>
  );
}

function ArticleHero({ item, category, urlFor }) {
  const clipId = useId().replace(/:/g, "");

  return (
    <header className="ad-hero">
      {/* این مسیر، لبهٔ منحنی عکسِ سمت چپ را مطابق وایرفریم می‌سازد. */}
      <svg className="ad-clip" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M.05,0 H.82 C.88,0 .89,.15 .85,.34 C.82,.49 .79,.70 .80,.78 C.81,.83 .88,.82 1,.94 C.79,1 .32,1 .12,1 Q0,1 0,.85 V.13 Q0,0 .05,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="ad-hero-art" style={{ "--ad-curve": `url(#${clipId})` }}>
        <Photo src={item.hero} alt={item.title} priority />
      </div>

      <div className="ad-hero-copy">
        <nav className="ad-crumb" aria-label="مسیر راهنما">
          <a href="/"><FiHome aria-hidden="true" /> خانه</a>
          <FiChevronLeft aria-hidden="true" />
          <a href={urlFor()}>وبلاگ</a>
          <FiChevronLeft aria-hidden="true" />
          <a href={urlFor({ category: item.topics[0] })}>{category.title}</a>
        </nav>

        <h1>{item.title}</h1>

        <div className="ad-meta">
          <ArticleDate date={item.date} />
          <span><FiClock aria-hidden="true" />{fa(item.minutes)} دقیقه مطالعه</span>
          <span><FiMessageCircle aria-hidden="true" />{fa(item.comments)} دیدگاه</span>
        </div>
      </div>
    </header>
  );
}

function ArticleSidebar({ item, articles, categories, settings, urlFor }) {
  const popular = [
    "interior-design-ideas", "kitchen-colors", "cabinet-care", "living-room-sofa",
  ]
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article && article.slug !== item.slug)
    .slice(0, 3);

  return (
    <aside className="ad-sidebar" aria-label="ابزارهای وبلاگ">
      {/* ارسال فرم، نتیجهٔ جستجو را در همان صفحهٔ اصلی وبلاگ نمایش می‌دهد. */}
      <form className="ad-search" action={urlFor()} method="get" role="search">
        <button type="submit" aria-label="جستجو"><FiSearch /></button>
        <input name="q" type="search" placeholder="جستجو در وبلاگ..." aria-label="عبارت جستجو" />
      </form>

      <section className="ad-panel">
        <h2><FiGrid aria-hidden="true" />دسته‌بندی‌ها</h2>
        <nav className="ad-rows" aria-label="دسته‌بندی مقالات">
          {categoryKeys.map((key) => (
            <a className="ad-row" href={urlFor({ category: key })} key={key}>
              <Photo src={categories[key].image} />
              <span>{categories[key].title}</span>
              <FiChevronLeft className="ad-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>

      <section className="ad-panel">
        <h2><FiStar aria-hidden="true" />مطالب محبوب</h2>
        <div className="ad-rows">
          {popular.map((article) => (
            <a className="ad-row ad-row--popular" key={article.slug}
              href={urlFor({ article: article.slug })}>
              <Photo src={article.cover} />
              <span>{article.title}</span>
            </a>
          ))}
        </div>
      </section>

      <a className="ad-consult" href={settings.consultationUrl}
        aria-label="درخواست مشاوره رایگان طراحی و اجرای کابینت">
        <img src="/weblogbaner.png" alt="" loading="lazy" />
        {/* اگر نوشته داخل خود بنر باشد، متن دوباره روی آن چاپ نمی‌شود. */}
        {!settings.consultationIncludesText && (
          <div className="ad-consult-copy">
            <FiHeadphones className="ad-headphones" aria-hidden="true" />
            <strong>مشاوره رایگان طراحی<br />و اجرای کابینت</strong>
            <span className="ad-pill">درخواست مشاوره <FiChevronLeft /></span>
          </div>
        )}
      </a>
    </aside>
  );
}

function RelatedArticles({ item, articles, urlFor }) {
  // مقاله‌های دارای بیشترین دستهٔ مشترک زودتر نمایش داده می‌شوند.
  const score = (article) => article.topics.filter((t) => item.topics.includes(t)).length;
  const related = articles.filter((a) => a.slug !== item.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);

  if (!related.length) return null;

  return (
    <section className="ad-related" aria-label="مطالب مرتبط">
      <h2 className="ad-related-title">مطالب مرتبط <IoLeaf aria-hidden="true" /></h2>
      <div className="ad-cards">
        {related.map((a) => (
          // کل کارت یک لینک است؛ نیازی به کلیک دقیق روی دکمه نیست.
          <a className="ad-card" key={a.slug} href={urlFor({ article: a.slug })}
            aria-label={`مطالعهٔ ${a.title}`}>
            <Photo src={a.cover} className="ad-cover" />
            <div className="ad-card-copy">
              <h3>{a.title}</h3>
              <ArticleDate date={a.date} />
              <span className="ad-pill">مطالعه بیشتر <FiChevronLeft /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function ArticleDetailPage({ item, articles, categories, settings, urlFor }) {
  return (
    <div className="ad-page" dir="rtl" lang="fa">
      <ArticleHero item={item} category={categories[item.topics[0]]} urlFor={urlFor} />

      <div className="ad-layout">
        <main className="ad-main">
          <article className="ad-story" aria-label={item.title}>
            <p className="ad-intro">{item.intro}</p>
            {item.sections.map(([heading, text], index) => (
              <React.Fragment key={heading}>
                {/* عکس عریض میان بخش اول و دوم مقاله قرار می‌گیرد. */}
                {index === 1 && (
                  <Photo src={item.inside} alt={`تصویر تکمیلی ${item.title}`} className="ad-inside" />
                )}
                <section className="ad-section">
                  <h2><IoLeaf aria-hidden="true" />{heading}</h2>
                  <p>{text}</p>
                </section>
              </React.Fragment>
            ))}
          </article>
          <RelatedArticles item={item} articles={articles} urlFor={urlFor} />
        </main>

        <ArticleSidebar item={item} articles={articles} categories={categories}
          settings={settings} urlFor={urlFor} />
      </div>
    </div>
  );
}
