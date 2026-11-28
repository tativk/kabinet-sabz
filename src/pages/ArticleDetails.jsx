import React, { Fragment, useId } from 'react';
import './ArticleDetails.css';

// آیکن‌های برداری مشترک دو صفحه؛ به فونت آیکن یا بستهٔ جداگانه نیازی نیست.
const shapes = {
  leaf: <><path fill="currentColor" stroke="none" d="M22 2C12 3.7 3.2 5.2 3.2 14.9c0 2 .6 3.6 1.7 4.7 4.8-5.2 8.8-9 14-13.1-4.5 4.9-8.5 9-12.5 14.1 3.1 1.6 7.8.7 10.6-2.9C20.4 13.4 20 8 22 2Z" /><path d="m2 23 5-7" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-14 4h1m3 0h1m3 0h1m-9 3h1m3 0h1" /></>,
  search: <><circle cx="10.5" cy="10.5" r="7.2" /><path d="m16 16 5.2 5.2" /></>,
  left: <path d="m14.5 5-7 7 7 7" />, right: <path d="m9.5 5 7 7-7 7" />,
  first: <path d="m11 6 6 6-6 6M5 6l6 6-6 6" />, last: <path d="m13 6-6 6 6 6m6-12-6 6 6 6" />,
  grid: <g fill="currentColor" stroke="none">{[[1, 1], [13, 1], [1, 13], [13, 13]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" rx="2" />)}</g>,
  sofa: <><path d="M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M5 19v2m14-2v2" /><path d="M2 11a2 2 0 0 1 4 0v3h12v-3a2 2 0 0 1 4 0v7H2Z" /></>,
  cabinet: <><rect x="2" y="3" width="20" height="18" rx="1.4" /><path d="M12 3v18M2 10h20m-7 3v2m-6-2v2" /></>,
  wood: <><path d="m2 12 12-8 8 4-12 9zM2 12v5l8 5 12-9V8m-12 9v5m3-11 3-2m-9 4 2-1" /></>,
  bag: <><path d="M4 8h16l2 13H2zM8 10V6a4 4 0 0 1 8 0v4" /></>,
  tool: <path d="M15 3a5.5 5.5 0 0 0-6 7.3L2.8 17a2.8 2.8 0 1 0 4 4l6.7-6.4a5.8 5.8 0 0 0 7.7-7.2l-3.6 3.4-3.1-1-1.1-3.1 3.4-3.4Z" />,
  star: <path fill="currentColor" d="m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7.1-1z" />,
  fire: <path fill="currentColor" stroke="none" d="M13 1c.7 5.3 4.6 6.8 5.3 10 .9-1 1.4-2 1.4-3.3 5.5 7.6.9 14-6.4 14.7 3.7-2.8 3.1-5.9.2-9.4 0 3-2.6 3.9-2.9 6.4-.2 1.3.3 2.2 1 3.1C3.9 21.9 1 16.1 4.8 9.4c.2 2.2 1.4 3 2 3.6C6.9 8 12 6.4 13 1Z" />,
  clock: <><circle cx="12" cy="12" r="9.2" /><path d="M12 6v6l4 2" /></>,
  chat: <><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="M7 10h2m4 0h3" /></>,
  home: <><path d="m2 10 10-8 10 8M5 9v12h5v-7h4v7h5V9" /></>,
};
export function BlogIcon({ name }) {
  return <svg className="wb-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>;
}

// وقتی مسیر خالی است هیچ درخواست شبکه‌ای برای عکس فرستاده نمی‌شود.
export function ImageSlot({ src = '', alt = '', className = '', eager = false, style }) {
  // همهٔ جایگاه‌های عکسِ غیر از بنر اصلی، در نبود تصویر اختصاصی از عکس عمومی استفاده می‌کنند.
  const imageSrc = src || '/images/baner77.png';
  return <span className={`wb-image ${className}`} style={style} aria-hidden={alt ? undefined : true}>
    <img src={imageSrc} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </span>;
}

export default function ArticleDetails({ article, sidebar, relatedCards, homeHref, categoryLabel }) {
  const { title, date, minutes, comments, intro, sections } = article;
  const mask = `blog-photo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return <div className="wd-page">
    <header className="wd-hero">
      {/* لبهٔ منحنی قاب عکس، مستقل از اندازهٔ فایل تصویری باقی می‌ماند. */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="wd-mask"><defs>
        <clipPath id={mask} clipPathUnits="objectBoundingBox"><path d="M.052 0H.832C.955 0 .84 .36 .817 .51C.784 .69 .79 .78 .864 .812C.924 .841 .973 .905 1 .934C.788 .989 .57 1 .317 1C.069 1 0 .976 0 .829V.113C0 .047 .02 0 .052 0Z" /></clipPath>
      </defs></svg>
      <ImageSlot className="wd-hero-photo" src={article.hero || article.cover} eager alt={title} style={{ '--wd-mask': `url(#${mask})` }} />
      <div className="wd-heading">
        <nav className="wd-crumbs" aria-label="مسیر صفحه"><a href={homeHref}><BlogIcon name="home" />خانه</a><BlogIcon name="left" /><a href="#/blog">وبلاگ</a><BlogIcon name="left" /><span aria-current="page">{categoryLabel}</span></nav>
        <h1>{title}</h1>
        <ul className="wd-meta" aria-label="مشخصات مقاله">
          <li><BlogIcon name="calendar" /><bdi dir="ltr">{date}</bdi></li>
          <li><BlogIcon name="clock" />{minutes.toLocaleString('fa-IR')} دقیقه مطالعه</li>
          <li><BlogIcon name="chat" />{comments.toLocaleString('fa-IR')} دیدگاه</li>
        </ul>
      </div>
    </header>
    <div className="wd-layout">
      <div className="wd-content">
        <article className="wd-prose" aria-label={title}>
          <p className="wd-lead">{intro}</p>
          {sections.map(([heading, text], i) => <Fragment key={heading}>
            <section><h2><BlogIcon name="leaf" />{heading}</h2><p>{text}</p></section>
            {/* در وایرفریم، عکس عریض بعد از نخستین بخش متن قرار دارد. */}
            {i === 0 && <ImageSlot className="wd-inline-photo" src={article.bodyImage} alt={article.bodyAlt || ''} />}
          </Fragment>)}
        </article>
        <section className="wd-related" aria-label="مطالب مرتبط">
          <h2>مطالب مرتبط <BlogIcon name="leaf" /></h2><div className="wd-related-grid">{relatedCards}</div>
        </section>
      </div>
      {sidebar}
    </div>
  </div>;
}
