// Weblog.jsx
// این کامپوننت را در مسیر وبلاگ سایت نمایش دهید: <Weblog />
// وابستگی آیکون‌ها: npm install react-icons
// هر مقاله نشانی مستقل دارد؛ بازکردن در تب جدید و دکمهٔ بازگشت مرورگر نیز کار می‌کنند.

import React from "react";
import {
  FiCalendar, FiChevronLeft, FiChevronRight, FiChevronsLeft,
  FiChevronsRight, FiClock, FiGrid, FiHeadphones, FiHome,
  FiLayers, FiMessageCircle, FiSearch, FiShoppingBag, FiStar, FiTool,
} from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaFire } from "react-icons/fa";
import { IoLeaf } from "react-icons/io5";
import { MdOutlineKitchen, MdWeekend } from "react-icons/md";
import "./Blog.css";

// فایل‌های پوشهٔ public با / شروع می‌شوند؛ public را در نشانی ننویسید.
const settings = {
  hero: "/heroweblog2.png",
  consultation: "/weblogbaner.png",
  consultationUrl: "/contact", // مسیر واقعی فرم مشاورهٔ سایت
  heroIncludesText: false,      // اگر تصویر هیرو بدون نوشته است، false کنید.
  consultationIncludesText: false, // اگر نوشته و دکمه روی عکس طراحی شده‌اند، true کنید.
};

const categories = {
  decor:    { title: "دکوراسیون داخلی", icon: MdWeekend, image: "/decore.jpg" },
  kitchen:  { title: "کابینت و آشپزخانه", icon: MdOutlineKitchen, image: "/baner66.png" },
  wood:     { title: "چوب و متریال", icon: FiLayers, image: "/images/cart/dining.webp" },
  buying:   { title: "راهنمای خرید", icon: FiShoppingBag, image: "/moshaver.png" },
  care:     { title: "نکات نگهداری", icon: FiTool, image: "/baner55.png" },
  tips:     { title: "نکات و ترفندها", icon: FiTool, image: "/baner55.png" },
  styles:   { title: "سبک‌های طراحی", icon: MdWeekend, image: "/saat.jpg" },
};

const listCategories = ["decor", "kitchen", "wood", "buying", "care"];
const detailCategories = ["decor", "tips", "wood", "buying", "styles"];

// برای هر مقاله: cover عکس کارت، hero عکس بالای جزئیات و inside عکس میان متن است.
// عکس کوچک «مطالب محبوب» و عکس کارت «مطالب مرتبط» از cover همان مقاله خوانده می‌شود.
const articles = [
  {
    slug: "cabinet-guide",
    title: "راهنمای انتخاب کابینت مناسب",
    date: "۱۴۰۴/۰۸/۲۰", minutes: 6, comments: 2,
    topics: ["kitchen", "buying"],
    cover: "/baner22.png", hero: "baner88.png", inside: "baner88.png",
    intro: "انتخاب کابینت مناسب، تأثیر زیادی در زیبایی و کارایی آشپزخانه دارد. پیش از انتخاب رنگ و مدل، ببینید کدام وسایل باید نزدیک اجاق، سینک یا میز آماده‌سازی قرار بگیرند.",
    sections: [
      ["از نقشهٔ آشپزخانه شروع کنید", "جای پنجره، انشعاب آب و مسیر باز شدن درها را روی نقشه مشخص کنید. یک کشوی زیبا اگر با در ماشین ظرف‌شویی برخورد کند، در استفادهٔ روزانه دردسرساز می‌شود."],
      ["بدنه و نمای کابینت را جدا بسنجید", "برای بدنه، نظافت و مقاومت در برابر رطوبت اهمیت دارد. برای نما، نمونهٔ روکش را کنار کف‌پوش و زیر نور واقعی آشپزخانه ببینید."],
      ["یراق‌آلات را امتحان کنید", "کشو و لولا را چند بار باز و بسته کنید. دسترسی به انتهای کشو و صدای بسته شدن در، از جزئیاتی هستند که هر روز متوجه آن‌ها خواهید شد."],
    ],
  },
  {
    slug: "wood-materials",
    title: "معرفی بهترین متریال‌های چوبی",
    date: "۱۴۰۴/۰۸/۱۸", minutes: 5, comments: 1,
    topics: ["wood", "buying"],
    cover: "/paletcolor.png", hero: "/baner99.png", inside: "/baner55.png",
    intro: "در این مقاله با متریال‌های چوبی و مزایای هر کدام آشنا می‌شوید. انتخاب مناسب برای یک میز غذاخوری لزوماً بهترین انتخاب برای درِ کمد یا بدنهٔ کتابخانه نیست.",
    sections: [
      ["چوب طبیعی و نقش رگه‌ها", "در چوب طبیعی، نقش دو قطعه دقیقاً یکسان نیست. برای صفحهٔ میز، نمونه‌ای را انتخاب کنید که جهت رگه و رنگ آن با ابعاد کار هماهنگ باشد."],
      ["روکش طبیعی چه تفاوتی دارد؟", "روکش، لایه‌ای نازک از چوب طبیعی روی یک مغزی است. هنگام خرید، علاوه بر سطح کار، اتصال لبه‌ها و تمیزی گوشه‌ها را بررسی کنید."],
      ["انتخاب بر اساس محل استفاده", "برای قفسه، وزن وسایل و فاصلهٔ تکیه‌گاه‌ها مهم است؛ برای میز، نوع پوشش نهایی و امکان ترمیم خراش اهمیت بیشتری دارد."],
    ],
  },
  {
    slug: "modern-wood-decor",
    title: "۵ ایده دکوراسیون مدرن با چوب",
    date: "۱۴۰۴/۰۸/۱۵", minutes: 5, comments: 3,
    topics: ["decor", "styles"],
    cover: "/images/Home/cta-plant-photo.png", hero: "/images/Home/02-hero-custom-design.png", inside: "/images/Home/02-hero-custom-design.png",
    intro: "با این پنج ایدهٔ ساده، فضای منزل خود را مدرن و دلنشین‌تر کنید؛ بدون آنکه لازم باشد همهٔ مبلمان را عوض کنید.",
    sections: [
      ["یک دیوار شاخص و یک شلف سبک", "ایدهٔ اول، استفاده از چوب فقط پشت میز تلویزیون است. ایدهٔ دوم، نصب یک شلف باریک روی دیوار مجاور است تا بافت چوب بدون سنگین شدن فضا تکرار شود."],
      ["میز روشن و پارچهٔ ساده", "برای ایدهٔ سوم، میز جلو مبلی روشن را روی فرش ساده قرار دهید. در ایدهٔ چهارم، صندلی چوبی را با یک نشیمن پارچه‌ای تک‌رنگ ترکیب کنید."],
      ["به قاب‌ها فرصت دیده شدن بدهید", "ایدهٔ پنجم، انتخاب چند قاب چوبی هم‌رنگ با فاصله‌های منظم است. کمی فضای خالی دور قاب‌ها نگه دارید تا ترکیب دیوار شلوغ نشود."],
    ],
  },
  {
    slug: "cabinet-care",
    title: "نکات مهم در نگهداری کابینت",
    date: "۱۴۰۴/۰۸/۱۲", minutes: 4, comments: 1,
    topics: ["care", "kitchen", "tips"],
    cover: "/images/FAQ/faq-cta.jpg", hero: "/images/FAQ/faq-hero.jpg", inside: "/images/FAQ/faq-hero.jpg",
    intro: "برای افزایش عمر کابینت‌ها، رعایت چند نکتهٔ ساده کافی است. لبه‌های نزدیک سینک و سطح اطراف دستگیره‌ها معمولاً بیشتر از بقیهٔ قسمت‌ها به مراقبت نیاز دارند.",
    sections: [
      ["آب را روی لبه‌ها باقی نگذارید", "بعد از شستن ظرف‌ها، قطره‌های مانده روی اتصال صفحه و لبهٔ کابینت را خشک کنید. برای نظافت، دستمال را مرطوب کنید و آب را مستقیم روی سطح نریزید."],
      ["شوینده را متناسب با روکش انتخاب کنید", "به دستور نگهداری سازنده توجه کنید و شویندهٔ تازه را ابتدا روی بخش کوچکی که دیده نمی‌شود امتحان کنید. اسفنج زبر می‌تواند روی نما خط بیندازد."],
      ["لولا و کشو را بررسی کنید", "اگر دری افتاده یا کشویی به بدنه گیر می‌کند، آن را با فشار نبندید. ابتدا مانع را پیدا کنید و در صورت نیاز، تنظیم یراق را به نصاب بسپارید."],
    ],
  },
  {
    slug: "interior-design-ideas",
    title: "ایده‌های نوین برای دکوراسیون داخلی منزل",
    date: "۱۴۰۴/۰۸/۱۲", minutes: 8, comments: 2,
    topics: ["decor", "styles", "tips"],
    cover: "#", hero: "#", inside: "#",
    intro: "دکوراسیون داخلی منزل یکی از مهم‌ترین عوامل در ایجاد آرامش و زیبایی فضای زندگی است. با انتخاب درست رنگ‌ها، متریال‌ها و چیدمان مناسب، می‌توانید فضایی دلنشین و کاربردی برای خود و خانواده‌تان بسازید. در این مقاله، به بررسی ایده‌های نوین و کاربردی برای دکوراسیون داخلی منزل می‌پردازیم.",
    sections: [
      ["انتخاب رنگ‌های مناسب", "رنگ‌ها تأثیر زیادی بر روحیه و احساس ما دارند. استفاده از رنگ‌های طبیعی مانند کرم، قهوه‌ای و سبز، به ایجاد فضایی آرام و صمیمی کمک می‌کند. ترکیب این رنگ‌ها با متریال چوبی، زیبایی محیط را دوچندان می‌کند."],
      ["استفاده از متریال طبیعی", "چوب، سنگ و پارچه‌های طبیعی، همیشه انتخابی عالی برای دکوراسیون داخلی هستند. این متریال‌ها نه‌تنها زیبایی خاصی به فضا می‌بخشند، بلکه حس طبیعت را نیز به خانهٔ شما می‌آورند."],
      ["نورپردازی هوشمندانه", "نور مناسب یکی از مهم‌ترین عناصر در طراحی دکوراسیون است. ترکیب نور طبیعی با نورپردازی مخفی و لوسترهای مدرن، می‌تواند فضایی دلپذیر و جذاب ایجاد کند."],
    ],
  },
  {
    slug: "kitchen-colors",
    title: "بهترین رنگ‌ها برای کابینت آشپزخانه",
    date: "۱۴۰۴/۰۸/۱۰", minutes: 4, comments: 2,
    topics: ["kitchen", "styles"],
    cover: "/televizion.jpg", hero: "/heroweblog2.png", inside: "#",
    intro: "رنگ کابینت زیر نور فروشگاه و کنار پنجرهٔ خانه یکسان به نظر نمی‌رسد. برای انتخاب میان رنگ‌های دلخواه، از نور و مصالح موجود در آشپزخانه شروع کنید.",
    sections: [
      ["نمونه را عمودی ببینید", "نمونه‌رنگ را مثل درِ کابینت عمودی قرار دهید و صبح و شب به آن نگاه کنید. زاویهٔ تابش نور روی برداشت شما از رنگ اثر می‌گذارد."],
      ["سبز زیتونی در کنار چوب", "اگر کف و دیوار روشن هستند، سبز زیتونی می‌تواند به کابینت‌های زمینی عمق بدهد. یک شلف چوبی کوچک بین دو ردیف، این ترکیب را گرم‌تر می‌کند."],
      ["سفید گرم یا کرم؟", "هر دو نمونه را کنار صفحهٔ کابینت بگذارید. رنگی را نگه دارید که ته‌رنگ سنگ یا سرامیک را بهتر نشان می‌دهد، نه رنگی که به‌تنهایی روشن‌تر است."],
    ],
  },
  {
    slug: "modern-kitchen",
    title: "۵ ایده کاربردی برای آشپزخانه مدرن",
    date: "۱۴۰۴/۰۸/۰۸", minutes: 5, comments: 0,
    topics: ["kitchen", "tips"],
    cover: "#", hero: "#", inside: "#",
    intro: "یک آشپزخانهٔ کاربردی الزاماً بزرگ نیست. محل نگهداری وسایل و روشنایی سطح کار می‌تواند از چند متر کابینت اضافه هم ارزشمندتر باشد.",
    sections: [
      ["سطح آماده‌سازی را آزاد کنید", "برای ایدهٔ اول، وسایل کم‌مصرف را از روی صفحه بردارید. برای ایدهٔ دوم، چاقو و تخته را در کشویی نزدیک همان سطح نگه دارید."],
      ["دو تغییر کوچک در کشوها", "ایدهٔ سوم، جداکنندهٔ قابل جابه‌جایی برای قاشق و ابزار است. ایدهٔ چهارم، نگهداری عمودی سینی‌هاست تا برای برداشتن یکی مجبور به برداشتن همه نشوید."],
      ["نور مستقیم روی صفحه", "پنجمین ایده، نور زیر کابینت دیواری است. پیش از نصب، محل چراغ را طوری امتحان کنید که هنگام کار سایهٔ دست روی تخته نیفتد."],
    ],
  },
  {
    slug: "living-room-sofa",
    title: "راهنمای انتخاب مبلمان مناسب",
    date: "۱۴۰۴/۰۷/۳۰", minutes: 6, comments: 1,
    topics: ["buying", "decor"],
    cover: "#", hero: "#", inside: "#",
    intro: "مبل مناسب فقط از روی عکس انتخاب نمی‌شود. عمق نشیمن، ارتفاع پشتی و فضایی که برای رفت‌وآمد باقی می‌ماند، تعیین می‌کنند در خانه چقدر راحت باشید.",
    sections: [
      ["اندازه را روی کف مشخص کنید", "محدودهٔ مبل را با نوار کاغذی روی کف علامت بزنید. مسیر ورودی تا پنجره و فاصلهٔ میز جلو مبلی را در همان حالت امتحان کنید."],
      ["نشیمن را آزمایش کنید", "چند دقیقه مانند حالت عادی خود بنشینید. کف پا باید تکیه‌گاه داشته باشد و برای تکیه دادن مجبور نشوید روی نشیمن به عقب بلغزید."],
      ["پارچه را در نور خانه ببینید", "یک تکه از پارچه را کنار پرده و فرش قرار دهید. اگر مبل مصرف روزانه دارد، پیش از خرید دربارهٔ روش نظافت و امکان تعویض روکش بپرسید."],
    ],
  },
  {
    slug: "wooden-table-care",
    title: "چگونه از میز چوبی مراقبت کنیم؟",
    date: "۱۴۰۴/۰۷/۲۸", minutes: 3, comments: 0,
    topics: ["care", "wood", "tips"],
    cover: "#", hero: "#", inside: "#",
    intro: "مراقبت از میز چوبی از شناخت پوشش سطح آن شروع می‌شود. میزی که روغن خورده با میزی که لاک شده، روش نگهداری یکسانی ندارد.",
    sections: [
      ["برای گرما و رطوبت زیرانداز بگذارید", "برای فنجان مرطوب از زیرلیوانی و برای ظرف داغ از زیرقابلمه‌ای استفاده کنید. اگر مایعی ریخت، آن را همان موقع با دستمال نرم جمع کنید."],
      ["گردگیری با دستمال نرم", "در امتداد رگه‌ها گردگیری کنید و از کشیدن اجسام زبر روی صفحه بپرهیزید. زیر وسایل تزئینی سنگین، لایه‌ای از نمد بگذارید."],
      ["ترمیم را با شناخت پوشش آغاز کنید", "پیش از استفاده از واکس یا روغن، نوع پوشش را از سازنده بپرسید. هر محصولی برای هر سطحی مناسب نیست."],
    ],
  },
];

const fa = (n) => Number(n).toLocaleString("fa-IR");
const normalize = (s) => s.replace(/ي/g, "ی").replace(/ك/g, "ک")
  .replace(/[\u200c\s]+/g, " ").trim().toLowerCase();

// استفاده از همان مسیر فعلی، بدون نیاز به نصب یا تغییر تنظیمات React Router
function blogUrl(values = {}) {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== "" && value != null) params.set(key, String(value));
  });
  const query = params.toString();
  return window.location.pathname + (query ? `?${query}` : "");
}

function Photo({ src, alt = "", className = "" }) {
  // تا وقتی # جایگزین نشده، فضای عکس حفظ می‌شود و عکس شکسته نشان داده نمی‌شود.
  return (
    <div className={`wb-photo ${className}`}>
      {src && src !== "#" && <img src={src} alt={alt} loading="lazy" />}
    </div>
  );
}

function SearchBox({ query = "", category = "", inSidebar = false }) {
  return (
    <form className={`wb-search ${inSidebar ? "wb-search--side" : ""}`}
      role="search" method="get" action={blogUrl()}>
      {category && <input type="hidden" name="category" value={category} />}
      <input type="search" name="q" defaultValue={query} aria-label="جستجو در مقالات"
        placeholder={inSidebar ? "جستجو در وبلاگ..." : "جستجو در مقالات..."} />
      <button type="submit" aria-label="جستجو"><FiSearch /></button>
    </form>
  );
}

function ArticleCard({ item, compact = false }) {
  return (
    // کل کارت فقط یک لینک است؛ عکس، تاریخ، متن و دکمه همگی قابل کلیک هستند.
    <a className={`wb-card ${compact ? "wb-card--compact" : ""}`}
      href={blogUrl({ article: item.slug })} aria-label={`مطالعهٔ ${item.title}`}>
      <Photo src={item.cover} className="wb-card-cover" />
      <div className="wb-card-body">
        <span className="wb-date"><FiCalendar /><bdi>{item.date}</bdi></span>
        <h3>{item.title}</h3>
        {!compact && <p>{item.intro}</p>}
        <span className="wb-pill">مطالعه بیشتر <FiChevronLeft /></span>
      </div>
    </a>
  );
}

function Categories({ detail, selected, query }) {
  return (
    <section className="wb-panel">
      <h2 className="wb-panel-title"><FiGrid /> دسته‌بندی‌ها</h2>
      <nav aria-label="دسته‌بندی مقالات" className="wb-panel-list">
        {(detail ? detailCategories : listCategories).map((key) => {
          const { title, icon: Icon, image } = categories[key];
          return (
            <a key={key} className="wb-category" aria-current={selected === key ? "page" : undefined}
              href={blogUrl({ category: key, q: query })}>
              {detail ? <Photo src={image} className="wb-category-photo" /> : <Icon />}
              <span>{title}</span><FiChevronLeft className="wb-row-arrow" />
            </a>
          );
        })}
      </nav>
    </section>
  );
}

function Popular({ detail, current }) {
  const ids = ["interior-design-ideas", "kitchen-colors", "cabinet-care", "living-room-sofa"];
  return (
    <section className="wb-panel">
      <h2 className="wb-panel-title">
        {detail ? <FiStar /> : <FaFire />} {detail ? "مطالب محبوب" : "مطالب پربازدید"}
      </h2>
      <div className="wb-panel-list">
        {ids.filter((id) => id !== current).slice(0, 3).map((id) => {
          const item = articles.find((a) => a.slug === id);
          return (
            <a className="wb-popular" key={id} href={blogUrl({ article: id })}>
              <Photo src={item.cover} /><span>{item.title}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Consultation({ detail }) {
  return (
    <a className="wb-consult" href={settings.consultationUrl}
      aria-label="درخواست مشاوره رایگان طراحی و اجرای کابینت">
      <img src={settings.consultation} alt="" loading="lazy" />
      {!settings.consultationIncludesText && (
        <div className="wb-consult-copy">
          {detail && <FiHeadphones />}
          <strong>مشاوره رایگان طراحی و اجرای کابینت</strong>
          <span className="wb-pill">درخواست مشاوره <FiChevronLeft /></span>
        </div>
      )}
    </a>
  );
}

function Sidebar({ detail = false, selected = "", query = "", current = "" }) {
  return (
    <aside className="wb-side" aria-label="ابزارها و پیشنهادهای وبلاگ">
      {detail && <SearchBox inSidebar />}
      <Categories detail={detail} selected={selected} query={query} />
      {!detail && <Consultation />}
      <Popular detail={detail} current={current} />
      {detail && <Consultation detail />}
    </aside>
  );
}

function Pagination({ page, total, category, query }) {
  if (total < 2) return null;
  const url = (p) => blogUrl({ page: p, category, q: query });
  const arrow = (target, label, Icon, disabled) => disabled
    ? <span className="wb-disabled" aria-hidden="true"><Icon /></span>
    : <a href={url(target)} aria-label={label}><Icon /></a>;

  return (
    <nav className="wb-pager" aria-label="صفحه‌بندی مقالات">
      {arrow(1, "اولین صفحه", FiChevronsRight, page === 1)}
      {arrow(page - 1, "صفحه قبل", FiChevronRight, page === 1)}
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
        <a key={p} href={url(p)} aria-current={p === page ? "page" : undefined}
          aria-label={`صفحه ${fa(p)}`}>{fa(p)}</a>
      ))}
      {arrow(page + 1, "صفحه بعد", FiChevronLeft, page === total)}
      {arrow(total, "آخرین صفحه", FiChevronsLeft, page === total)}
    </nav>
  );
}

// ───────────── صفحهٔ اول: فهرست وبلاگ؛ سایدبار در سمت چپ ─────────────
export function BlogHome({ params }) {
  const query = params.get("q")?.trim() || "";
  const key = params.get("category");
  const category = Object.hasOwn(categories, key) ? key : "";
  const results = articles.filter((a) =>
    (!category || a.topics.includes(category)) &&
    normalize(`${a.title} ${a.intro}`).includes(normalize(query))
  );
  const pageSize = 4;
  const total = Math.ceil(results.length / pageSize);
  const page = Math.max(1, Math.min(total, parseInt(params.get("page"), 10) || 1));

  return (
    <>
      <header className="wb-home-hero">
        <img src={settings.hero} alt="" fetchPriority="high" />
        <div className={settings.heroIncludesText ? "wb-sr" : "wb-hero-copy"}>
          <IoLeaf /><h1>وبلاگ چوب سبز</h1>
         <p>مطالب مفید و کاربردی دربارهٔ انتخاب شما</p>
        </div>
      </header>
      <div className="wb-shell wb-layout wb-layout--home">
        <main className="wb-main">
          <SearchBox query={query} category={category} />
          <h2 className="wb-heading">
            <IoLeaf />{category ? categories[category].title : query ? "نتایج جستجو" : "جدیدترین مقالات"}
          </h2>
          {(category || query) && (
            <div className="wb-filter">
              <span>{fa(results.length)} مقاله{query && ` برای «${query}»`}</span>
              <a href={blogUrl()}>نمایش همه مقالات</a>
            </div>
          )}
          {results.length ? (
            <div className="wb-cards">
              {results.slice((page - 1) * pageSize, page * pageSize).map((item) =>
                <ArticleCard key={item.slug} item={item} />
              )}
            </div>
          ) : <p className="wb-empty">مقاله‌ای پیدا نشد. عبارت دیگری را جستجو کنید.</p>}
          <Pagination page={page} total={total} category={category} query={query} />
        </main>
        <Sidebar selected={category} query={query} />
      </div>
    </>
  );
}

// ───────────── صفحهٔ دوم: جزئیات مقاله؛ سایدبار در سمت راست ─────────────
function DetailHeader({ item }) {
  const category = item.topics[0];
  return (
    <header className="wb-detail-hero">
      {/* این مسیر فقط برای برش منحنی عکس است؛ همهٔ آیکون‌ها از react-icons هستند. */}
      <svg width="0" height="0" className="wb-clip-def" aria-hidden="true">
        <defs>
          <clipPath id="wb-hero-curve" clipPathUnits="objectBoundingBox">
            <path d="M.05,0 H.82 C.90,0 .89,.17 .85,.34 C.82,.48 .79,.72 .81,.79 C.83,.84 .91,.83 1,.94 C.74,1 .36,1 .12,1 C.04,1 0,.96 0,.86 V.12 Q0,0 .05,0Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="wb-detail-photo">
        {item.hero !== "#" && <img src={item.hero} alt={item.title} fetchPriority="high" />}
      </div>
      <div className="wb-detail-copy">
        <nav className="wb-crumb" aria-label="مسیر راهنما">
          <a href="/"><FiHome /> خانه</a><FiChevronLeft />
          <a href={blogUrl()}>وبلاگ</a><FiChevronLeft />
          <a href={blogUrl({ category })}>{categories[category].title}</a>
        </nav>
        <h1>{item.title}</h1>
        <div className="wb-meta">
          <span><FiCalendar /><bdi>{item.date}</bdi></span>
          <span><FiClock />{fa(item.minutes)} دقیقه مطالعه</span>
          <span><FiMessageCircle />{fa(item.comments)} دیدگاه</span>
        </div>
      </div>
    </header>
  );
}

export function ArticleDetails({ item }) {
  const others = articles.filter((a) => a.slug !== item.slug);
  const sharesTopic = (a) => a.topics.some((topic) => item.topics.includes(topic));
  const related = [...others.filter(sharesTopic), ...others.filter((a) => !sharesTopic(a))].slice(0, 3);

  return (
    <>
      <DetailHeader item={item} />
      <div className="wb-shell wb-layout wb-layout--detail">
        <main className="wb-main">
          <article className="wb-story">
            <p className="wb-intro">{item.intro}</p>
            {item.sections.map(([heading, text], i) => (
              <section key={heading}>
                {i === 1 && <Photo src={item.inside} alt={`تصویر مقالهٔ ${item.title}`} className="wb-inline-photo" />}
                <h2><IoLeaf />{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
          </article>
          <section aria-label="مطالب مرتبط">
            <h2 className="wb-heading wb-heading--related">مطالب مرتبط <IoLeaf /></h2>
            <div className="wb-related">
              {related.map((a) => <ArticleCard key={a.slug} item={a} compact />)}
            </div>
          </section>
        </main>
        <Sidebar detail current={item.slug} />
      </div>
    </>
  );
}


export default function Weblog() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("article");
  const item = articles.find((a) => a.slug === slug);
  return (
    <main>
      <Header />
      <div className="wb" dir="rtl" lang="fa">
        {!slug ? <BlogHome params={params} /> : item ? <ArticleDetails item={item} /> : (
          <main className="wb-shell wb-empty">
            <h1>مقاله پیدا نشد</h1><a href={blogUrl()}>بازگشت به وبلاگ</a>
          </main>
        )}
      </div>
      <Footer />
    </main>
  );
}

