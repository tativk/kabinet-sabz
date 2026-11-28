import React, { useEffect, useState } from 'react';
import ArticleDetails, { BlogIcon, ImageSlot } from './ArticleDetails';
import './Blog.css';

// برای قرار دادن عکس، مسیر آن در پوشهٔ public را با / شروع کنید؛ مثلاً /images/wood.webp.
const categories = {
  interior: { label: 'دکوراسیون داخلی', icon: 'sofa', image: '' },
  kitchen: { label: 'کابینت و آشپزخانه', icon: 'cabinet', image: '' },
  wood: { label: 'چوب و متریال', icon: 'wood', image: '' },
  buying: { label: 'راهنمای خرید', icon: 'bag', image: '' },
  care: { label: 'نکات نگهداری', icon: 'tool', image: '' },
  tips: { label: 'نکات و ترفندها', icon: 'leaf', image: '' },
  styles: { label: 'سبک‌های طراحی', icon: 'sofa', image: '' },
};
const listCategories = ['interior', 'kitchen', 'wood', 'buying', 'care'];
const detailCategories = ['interior', 'tips', 'wood', 'buying', 'styles'];
const popularIds = ['interior-ideas', 'kitchen-colors', 'cabinet-care'];
const perPage = 4;
const fa = (n) => Number(n).toLocaleString('fa-IR', { useGrouping: false });

// داده‌های نمونه به ترتیب تاریخ انتشار؛ هر شناسه یک نشانی دائمی و یک متن مستقل دارد.
// cover: عکس کارت و بندانگشتی، hero: عکس بالای جزئیات، bodyImage: عکس میان متن.
function entry(id, title, date, tags, minutes, intro, sections, related = []) {
  return { id, title, date, tags, minutes, intro, sections, related,
    comments: 0, cover: '', hero: '', bodyImage: '' };
}
export const articles = [
  entry('cabinet-guide', 'راهنمای انتخاب کابینت مناسب', '۱۴۰۴/۰۸/۲۰', ['kitchen', 'buying'], 6, 'انتخاب کابینت مناسب، تأثیر زیادی در زیبایی و کارایی آشپزخانهٔ شما دارد. پیش از انتخاب مدل درها، به مسیر حرکت، جای وسایل و نور طبیعی آشپزخانه توجه کنید.', [
    ['از نقشهٔ آشپزخانه شروع کنید', 'فاصلهٔ سینک، اجاق و یخچال را روی نقشه مشخص کنید. کشوهای عمیق نزدیک اجاق و یک سطح کار آزاد کنار سینک، آماده‌سازی غذا را آسان‌تر می‌کنند.'],
    ['جنس بدنه و رویه را جدا بسنجید', 'لبه‌های نزدیک سینک باید در برابر پاشش آب محافظت شوند. هنگام دیدن نمونه‌ها، علاوه بر رنگ در، کیفیت لبه‌ها، پشت کار و حرکت ریل کشو را هم بررسی کنید.'],
    ['رنگ را در نور خانه ببینید', 'نمونهٔ در کابینت را صبح و شب کنار کف‌پوش بگذارید. نور گرم ممکن است رنگ چوب را عسلی‌تر نشان دهد؛ تصمیم نهایی را زیر نور خود آشپزخانه بگیرید.'],
  ]),
  entry('wood-materials', 'معرفی بهترین متریال‌های چوبی', '۱۴۰۴/۰۸/۱۸', ['wood', 'buying'], 5, 'در این مقاله با متریال‌های چوبی و مزایای هر کدام آشنا می‌شوید. جنس مناسب برای یک میز ناهارخوری لزوماً بهترین انتخاب برای یک قفسه یا در کابینت نیست.', [
    ['چوب یکپارچه برای سطوح ماندگار', 'رگه‌های طبیعی هر قطعه منحصربه‌فرد هستند. برای صفحهٔ میز، دربارهٔ پوشش نهایی و امکان ترمیم موضعی از سازنده بپرسید.'],
    ['روکش طبیعی برای سطوح بزرگ', 'روکش، لایه‌ای نازک از چوب واقعی روی یک بستر پایدار است. کنار هم نشاندن ورق‌های هم‌طرح روی درهای بلند، ظاهر یکپارچه‌تری می‌سازد.'],
    ['انتخاب بر اساس محل استفاده', 'برای گوشه‌های پررفت‌وآمد، استحکام لبه مهم است؛ در مجاورت رطوبت، آب‌بندی اولویت دارد. ابتدا نیاز را مشخص کنید و بعد نمونه‌ها را مقایسه کنید.'],
  ]),
  entry('modern-wood', '۵ ایده دکوراسیون مدرن با چوب', '۱۴۰۴/۰۸/۱۵', ['interior', 'styles'], 5, 'با این پنج ایدهٔ ساده، فضای منزل خود را مدرن و دلنشین‌تر کنید. مقدار کمی چوب در جای درست، بدون شلوغ کردن خانه به فضا گرما می‌دهد.', [
    ['یک دیوار شاخص و یک نیمکت ساده', 'به جای پوشاندن همهٔ دیوارها، یک قاب چوبی پشت تلویزیون بسازید. یک نیمکت باریک با خطوط هم‌جهت در ورودی، ایدهٔ دوم برای تکرار همان زبان طراحی است.'],
    ['قفسهٔ شناور و میز کم‌ارتفاع', 'برای ایدهٔ سوم، چند کتاب روی یک قفسهٔ خلوت بچینید. در نشیمن، یک میز کم‌ارتفاع با پایه‌های ظریف، راه چهارم برای باز نگه داشتن دید است.'],
    ['بافت را با پارچه متعادل کنید', 'ایدهٔ پنجم ترکیب سطح صاف چوب با پارچهٔ بافت‌دار است. یک کوسن کتانی یا پردهٔ ساده کنار میز چوبی کافی است.'],
  ]),
  entry('cabinet-care', 'نکات مهم در نگهداری کابینت', '۱۴۰۴/۰۸/۱۲', ['care', 'kitchen', 'tips'], 4, 'برای افزایش عمر کابینت‌ها، رعایت چند نکتهٔ ساده کافی است. روش تمیز کردن را با جنس روکش هماهنگ کنید تا رنگ و بافت سطح سالم بماند.', [
    ['رطوبت را روی لبه‌ها رها نکنید', 'پس از شست‌وشو، درز کنار سینک و لبهٔ پایین درها را خشک کنید. نفوذ مکرر آب به اتصالات می‌تواند به بدنه آسیب بزند.'],
    ['با دستمال نرم تمیز کنید', 'ابتدا گرد و غبار را بردارید و بعد با دستمال کمی نم‌دار سطح را پاک کنید. شوینده را ابتدا در نقطه‌ای دور از دید امتحان کنید.'],
    ['از یراق‌ها غافل نشوید', 'اگر در هنگام بسته شدن به بدنه می‌ساید، لولا را بررسی کنید. پر کردن بیش از حد کشو هم فشار زیادی روی ریل وارد می‌کند.'],
  ]),
  { ...entry('interior-ideas', 'ایده‌های نوین برای دکوراسیون داخلی منزل', '۱۴۰۴/۰۸/۱۲', ['interior', 'styles'], 8, 'دکوراسیون داخلی منزل یکی از مهم‌ترین عوامل در ایجاد آرامش و زیبایی فضای زندگی است. با انتخاب درست رنگ‌ها، متریال‌ها و چیدمان مناسب، می‌توانید فضایی دلنشین و کاربردی برای خود و خانواده‌تان بسازید. در این مقاله، به بررسی ایده‌های نوین و کاربردی برای دکوراسیون داخلی منزل می‌پردازیم.', [
    ['انتخاب رنگ‌های مناسب', 'رنگ‌ها تأثیر زیادی بر روحیه و احساس ما دارند. استفاده از رنگ‌های طبیعی مانند کرم، قهوه‌ای و سبز، به ایجاد فضایی آرام و صمیمی کمک می‌کند. ترکیب این رنگ‌ها با متریال چوبی، زیبایی محیط را دوچندان می‌کند.'],
    ['استفاده از متریال طبیعی', 'چوب، سنگ و پارچه‌های طبیعی، همیشه انتخابی عالی برای دکوراسیون داخلی هستند. این متریال‌ها نه‌تنها زیبایی خاصی به فضا می‌بخشند، بلکه حس طبیعت را نیز به خانهٔ شما می‌آورند.'],
    ['نورپردازی هوشمندانه', 'نور مناسب، یکی از مهم‌ترین عناصر در طراحی دکوراسیون است. ترکیب نور طبیعی با نورپردازی مخفی و لوسترهای مدرن، می‌تواند فضایی دلپذیر و جذاب ایجاد کند.'],
  ], ['kitchen-ideas', 'sofa-guide', 'wood-materials']), comments: 2 },
  entry('kitchen-colors', 'بهترین رنگ‌ها برای کابینت آشپزخانه', '۱۴۰۴/۰۸/۱۰', ['kitchen', 'styles'], 4, 'رنگ کابینت در کنار کف، دیوار و نور پنجره معنا پیدا می‌کند. یک پالت محدود معمولاً از چند رنگ پراکنده، آرام‌تر و هماهنگ‌تر به نظر می‌رسد.', [
    ['با رنگ کف شروع کنید', 'اگر کف رگه‌های گرم دارد، یک کرم ملایم را کنار آن امتحان کنید. برای کف خاکستری، نمونهٔ سبز زیتونی هم می‌تواند تعادل خوبی بسازد.'],
    ['روی کابینت‌های بالا سبک‌تر کار کنید', 'در آشپزخانهٔ کم‌نور، درهای روشن در ردیف بالا سنگینی بصری را کمتر می‌کنند. ردیف پایین می‌تواند تیره‌تر باشد.'],
    ['رنگ سوم را محدود کنید', 'برای دستگیره و چراغ، یک پرداخت ثابت انتخاب کنید. این تکرار کوچک اجزای مختلف آشپزخانه را به هم پیوند می‌دهد.'],
  ]),
  entry('kitchen-ideas', '۵ ایده کاربردی برای آشپزخانه مدرن', '۱۴۰۴/۰۸/۰۸', ['kitchen', 'tips'], 5, 'آشپزخانهٔ مدرن پیش از هر چیز باید کار روزانه را آسان کند. با چند تغییر کوچک می‌توانید سطح کار را خلوت و وسایل ضروری را در دسترس نگه دارید.', [
    ['سطح کار و نور زیر کابینت', 'ایدهٔ اول آزاد گذاشتن یک بخش پیوسته برای آماده‌سازی غذاست. برای ایدهٔ دوم، نور ملایمی زیر کابینت دیواری بگذارید تا سایهٔ بدن روی میز نیفتد.'],
    ['کشوهای تقسیم‌شده و قفسهٔ باریک', 'قاشق و چنگال را در تقسیم‌کننده بچینید و برای ادویه از یک قفسهٔ کم‌عمق استفاده کنید. این دو راهکار نیاز به جست‌وجو در انتهای کابینت را کم می‌کنند.'],
    ['سطل تفکیک را نزدیک سینک بگذارید', 'پنجمین ایده، اختصاص یک کشوی قابل شست‌وشو به پسماند است؛ جایی که بدون عبور از تمام آشپزخانه به آن دسترسی داشته باشید.'],
  ]),
  entry('sofa-guide', 'راهنمای انتخاب مبلمان مناسب', '۱۴۰۴/۰۷/۳۰', ['buying', 'interior'], 6, 'پیش از خرید مبلمان، مسیر ورود، ابعاد اتاق و شیوهٔ استفادهٔ روزانه را بسنجید. تناسب مبل با اتاق، مهم‌تر از بزرگی یا کوچکی آن در نمایشگاه است.', [
    ['جای مبل را روی زمین مشخص کنید', 'با نوار کاغذی، طول و عمق مبل را روی کف علامت بزنید. حالا می‌توانید عرض راهرو و فاصله تا میز پذیرایی را واقع‌بینانه ببینید.'],
    ['نشستن را امتحان کنید', 'عمق نشیمن باید با قد افراد خانه هماهنگ باشد. وقتی تکیه می‌دهید، به محل قرار گرفتن پاها و حمایت پشتی از کمر توجه کنید.'],
    ['پارچه را برای زندگی روزانه انتخاب کنید', 'برای استفادهٔ زیاد، پارچهٔ مقاوم و قابل نظافت ارزش بیشتری دارد. روش مراقبت از پارچه را پیش از خرید بررسی کنید.'],
  ]),
  entry('wood-table', 'مراقبت از میز ناهارخوری چوبی', '۱۴۰۴/۰۷/۲۶', ['care', 'wood', 'tips'], 3, 'با چند عادت روزانه می‌توان ظاهر طبیعی میز ناهارخوری را حفظ کرد. مهم‌ترین نکته این است که نوع پوشش سطح میز را بشناسید.', [
    ['از گرمای مستقیم دور نگه دارید', 'برای ظرف داغ از زیرقابلمه‌ای استفاده کنید. تماس مستقیم با سطح میز ممکن است به پوشش نهایی آن آسیب بزند.'],
    ['آب را سریع جمع کنید', 'لیوان خیس را روی زیرلیوانی بگذارید و قطره‌ها را با پارچهٔ نرم پاک کنید. برای خشک کردن از جریان هوای طبیعی کمک بگیرید.'],
    ['به راهنمای سازنده رجوع کنید', 'میز روغن‌خورده و میز لاک‌خورده مراقبت یکسانی نمی‌خواهند. پیش از استفاده از روغن یا واکس، دستور نگهداری محصول را بخوانید.'],
  ]),
];

function listUrl({ q = '', category = '', page = 1 } = {}) {
  const p = new URLSearchParams();
  if (q) p.set('q', q);
  if (category) p.set('category', category);
  if (page > 1) p.set('page', String(page));
  return `#/blog${p.size ? `?${p}` : ''}`;
}
const detailUrl = (id) => `#/blog/${id}`;
const normalize = (text) => text.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\s\u200c]+/g, ' ').trim().toLowerCase();
const currentHash = () => typeof window === 'undefined' ? '' : window.location.hash;

function ListHero({ heroHasText }) {
  const [loaded, setLoaded] = useState(false);
  return <header className="wb-list-hero">
    <picture>
      <source media="(max-width: 639px)" srcSet="/heroweblog2.png" />
      <img className={`wb-banner${loaded ? ' is-ready' : ''}`} src="/heroweblog1.png" alt="" onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} />
    </picture>
    {/* اگر نوشته روی خود بنر باشد، عنوان فقط برای صفحه‌خوان باقی می‌ماند. */}
    <div className={heroHasText && loaded ? 'wb-sr-only' : 'wb-hero-copy'}>
      <span className="wb-hero-mark" aria-hidden="true"><BlogIcon name="leaf" /></span>
      <h1>وبلاگ چوب سبز</h1><p>مطالب مفید و کاربردی درباره دکوراسیون،<br />کابینت و طراحی داخلی</p>
    </div>
  </header>;
}

function SearchBox({ value, onChange, onSubmit, compact = false }) {
  return <form className={`wb-search${compact ? ' wb-search-small' : ''}`} role="search" onSubmit={(e) => { e.preventDefault(); onSubmit(value); }}>
    <input aria-label="جست‌وجو در مقالات" type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={compact ? 'جست‌وجو در وبلاگ…' : 'جست‌وجو در مقالات…'} />
    <button type="submit" aria-label="جست‌وجو"><BlogIcon name="search" /></button>
  </form>;
}

function Card({ article, compact = false }) {
  // خود کارت یک لینک است؛ دکمهٔ نمایشی داخل آن، لینک تودرتو ایجاد نمی‌کند.
  return <article className={`wb-card${compact ? ' wb-card-mini' : ''}`}>
    <a className="wb-card-link" href={detailUrl(article.id)} aria-label={`مطالعهٔ ${article.title}`}>
      <ImageSlot src={article.cover} className="wb-card-photo" />
      <div className="wb-card-info">
        <span className="wb-date"><BlogIcon name="calendar" /><bdi>{article.date}</bdi></span>
        <h3>{article.title}</h3>
        {!compact && <p>{article.intro}</p>}
        <span className="wb-pill">مطالعه بیشتر <BlogIcon name="left" /></span>
      </div>
    </a>
  </article>;
}

function SidePanel({ title, icon, children, className = '' }) {
  return <section className={`wb-panel ${className}`}><h2><BlogIcon name={icon} />{title}</h2>{children}</section>;
}
function Sidebar({ detail, selected, consultationHref, consultationImage, onSearch }) {
  const [term, setTerm] = useState('');
  const categoryPanel = <SidePanel title="دسته‌بندی‌ها" icon="grid" className="wb-category-panel">
    <ul>{(detail ? detailCategories : listCategories).map((key) => <li key={key}>
      <a href={listUrl({ category: selected === key ? '' : key })} aria-current={selected === key ? 'true' : undefined}>
        {detail ? <ImageSlot src={categories[key].image} className="wb-cat-thumb" /> : <BlogIcon name={categories[key].icon} />}
        <span>{categories[key].label}</span><BlogIcon name="left" />
      </a>
    </li>)}</ul>
  </SidePanel>;
  const popular = <SidePanel title={detail ? 'مطالب محبوب' : 'مطالب پر بازدید'} icon={detail ? 'star' : 'fire'} className="wb-popular-panel">
    <ul>{popularIds.map((id) => { const a = articles.find((item) => item.id === id); return <li key={id}>
      <a href={detailUrl(id)}><ImageSlot src={a.cover} className="wb-pop-thumb" /><span>{a.title}</span></a>
    </li>; })}</ul>
  </SidePanel>;
  const consult = <section className="wb-consult">
    <ImageSlot src={consultationImage} className="wb-consult-photo" />
    <div><h2>مشاوره رایگان طراحی<br />و اجرای کابینت</h2><a href={consultationHref} className="wb-pill">درخواست مشاوره <BlogIcon name="left" /></a></div>
  </section>;
  return <aside className={`wb-sidebar${detail ? ' wb-side-detail' : ''}`} aria-label="ابزارهای وبلاگ">
    {detail && <SearchBox compact value={term} onChange={setTerm} onSubmit={onSearch} />}
    {categoryPanel}{detail ? popular : consult}{detail ? consult : popular}
  </aside>;
}
function Pagination({ page, pages, url }) {
  if (pages < 2) return null;
  const nav = (to, icon, label, disabled) => disabled
    ? <span className="wb-page-off" aria-hidden="true"><BlogIcon name={icon} /></span>
    : <a href={url(to)} aria-label={label}><BlogIcon name={icon} /></a>;
  return <nav className="wb-pagination" aria-label="صفحه‌بندی مقالات">
    {nav(1, 'first', 'اولین صفحه', page === 1)}{nav(page - 1, 'right', 'صفحهٔ قبل', page === 1)}
    {Array.from({ length: pages }, (_, i) => <a key={i} href={url(i + 1)} aria-current={page === i + 1 ? 'page' : undefined} aria-label={`صفحهٔ ${fa(i + 1)}`}>{fa(i + 1)}</a>)}
    {nav(page + 1, 'left', 'صفحهٔ بعد', page === pages)}{nav(pages, 'last', 'آخرین صفحه', page === pages)}
  </nav>;
}

// این ورودی هر دو صفحه را بدون وابستگی به کتابخانهٔ مسیریابی نمایش می‌دهد.
export default function Blog({ homeHref = '/', consultationHref = '/contact', consultationImage = '', heroHasText = true }) {
  const [hash, setHash] = useState(currentHash);
  useEffect(() => {
    const sync = () => setHash(currentHash());
    window.addEventListener('hashchange', sync);
    sync();
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const [path, rawQuery = ''] = hash.split('?');
  const id = path.startsWith('#/blog/') ? path.slice(7) : '';
  const params = new URLSearchParams(rawQuery);
  const q = params.get('q') || '';
  const key = params.get('category');
  const category = Object.hasOwn(categories, key) ? key : '';
  const filtered = articles.filter((a) => (!category || a.tags.includes(category)) && normalize(`${a.title} ${a.intro} ${a.tags.map((k) => categories[k].label).join(' ')}`).includes(normalize(q)));
  const pages = Math.ceil(filtered.length / perPage);
  const page = Math.min(Math.max(1, pages), Math.max(1, parseInt(params.get('page'), 10) || 1));
  const article = articles.find((a) => a.id === id);
  useEffect(() => {
    if (id) window.scrollTo(0, 0);
  }, [id]);
  // هنگام تایپ، تاریخچه را با یک ورودی به ازای هر حرف پر نمی‌کنیم.
  function search(next) {
    const url = listUrl({ category, q: next });
    window.history.replaceState(window.history.state, '', url);
    setHash(url);
  }
  const sidebar = <Sidebar key={id || 'list'} detail={Boolean(id)} selected={category} consultationHref={consultationHref} consultationImage={consultationImage} onSearch={(text) => { window.location.hash = listUrl({ q: text.trim() }); }} />;
  let content;
  if (article) {
    const ranked = [...article.related.map((s) => articles.find((a) => a.id === s)), ...articles.filter((a) => a.tags.some((tag) => article.tags.includes(tag))), ...articles];
    const related = [...new Set(ranked)].filter((a) => a && a !== article).slice(0, 3);
    content = <ArticleDetails article={article} sidebar={sidebar} homeHref={homeHref} relatedCards={related.map((a) => <Card key={a.id} article={a} compact />)} />;
  } else if (id) {
    content = <div className="wb-empty"><h1>مقاله پیدا نشد</h1><a href={listUrl()}>بازگشت به وبلاگ</a></div>;
  } else {
    content = <><ListHero heroHasText={heroHasText} /><div className="wb-list-layout">
      <div className="wb-feed"><SearchBox value={q} onChange={search} onSubmit={(text) => search(text.trim())} />
        {/* در نمایش جمع‌وجور، دسته‌ها پیش از کارت‌ها در دسترس هستند. */}
        <nav className="wb-chips" aria-label="انتخاب دسته"><a href={listUrl({ q })} aria-current={!category ? 'true' : undefined}>همه</a>{[...new Set([...listCategories, ...(category ? [category] : [])])].map((k) => <a key={k} href={listUrl({ q, category: k })} aria-current={category === k ? 'true' : undefined}>{categories[k].label}</a>)}</nav>
        <div className="wb-feed-heading"><BlogIcon name="leaf" /><h2>{category ? categories[category].label : q ? 'نتایج جست‌وجو' : 'جدیدترین مقالات'}</h2><i aria-hidden="true" /></div>
        {(category || q) && <div className="wb-filter-status"><span role="status">{fa(filtered.length)} مقاله پیدا شد</span><a href={listUrl()}>پاک کردن فیلترها</a></div>}
        {filtered.length ? <div className="wb-card-grid">{filtered.slice((page - 1) * perPage, page * perPage).map((a) => <Card key={a.id} article={a} />)}</div> : <div className="wb-empty"><h3>مقاله‌ای پیدا نشد</h3><p>عبارت کوتاه‌تری بنویسید یا دسته‌بندی را تغییر دهید.</p></div>}
        <Pagination page={page} pages={pages} url={(p) => listUrl({ category, q, page: p })} />
      </div>{sidebar}
    </div></>;
  }
  return <main className="wood-blog" dir="rtl" lang="fa">{content}</main>;
}
