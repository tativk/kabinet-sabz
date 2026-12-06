import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useOutletContext } from "react-router-dom";
import {
  FiArrowLeft, FiAward, FiBookOpen, FiCheckCircle, FiEdit3,
  FiEye, FiFeather, FiHeart, FiHome, FiImage, FiInfo,
  FiRefreshCw, FiSettings, FiShield, FiStar, FiUser,
  FiVolume2, FiZoomIn,
} from "react-icons/fi";
import { adminUrl, mediaSlots } from "./AdminDashboard";
import "./AdminAbout.css";

const sections = [
  ["intro", "معرفی بالای صفحه"],
  ["founder", "معرفی مؤسس"],
  ["certificate", "مدرک مؤسس"],
  ["values", "ارزش‌های مجموعه"],
  ["story", "داستان ما"],
  ["cta", "دعوت به اقدام"],
  ["craft", "کیفیت و کارگاه"],
  ["home-summary", "خلاصه صفحه خانه"],
  ["media", "تصاویر و مدرک"],
];

const valueIcons = [FiHeart, FiStar, FiAward, FiFeather];

function textValue(page, key) {
  if (!Object.prototype.hasOwnProperty.call(page, key)) {
    return "این فیلد در پاسخ سرور نیست.";
  }
  if (page[key] == null || page[key] === "") return "ثبت نشده";
  if (typeof page[key] !== "string") return "مقدار دریافتی معتبر نیست.";
  return page[key].trim() || "ثبت نشده";
}

function imageSource(page, field, base) {
  if (!Object.prototype.hasOwnProperty.call(page, field)) {
    return { note: "این فیلد در پاسخ سرور نیست." };
  }
  const raw = page[field];
  if (raw == null || (typeof raw === "string" && !raw.trim())) {
    return { note: "هنوز تصویری ثبت نشده است." };
  }
  if (typeof raw === "string") {
    try {
      const url = new URL(raw.trim(), base);
      if (["http:", "https:"].includes(url.protocol)) return { url: url.href };
    } catch {
      // یک آدرس نامعتبر نباید نمایش بقیهٔ صفحه را متوقف کند.
    }
  }
  return { note: "آدرس تصویر معتبر نیست." };
}

// متن‌های بلند، اندازهٔ کارت را در اولین نمایش به هم نمی‌زنند.
// کاربر می‌تواند متن کامل را با ماوس یا صفحه‌کلید باز کند.
function FieldList({ page, fields, stacked = false }) {
  return (
    <dl className={`am-fields${stacked ? " am-fields-stacked" : ""}`}>
      {fields.map(([key, label]) => {
        const value = textValue(page, key);
        const short = Array.from(value);
        const isLong = short.length > 120;

        return (
          <div className="am-field" key={key}>
            <dt>{label}</dt>
            <dd>
              {isLong ? (
                <details className="am-long">
                  <summary>
                    <span className="am-excerpt">{short.slice(0, 85).join("")}… </span>
                    <span className="am-read-more">متن کامل</span>
                  </summary>
                  <p>{value}</p>
                </details>
              ) : value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function Card({ id, icon: Icon, title, className = "", children }) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`am-title-${id}`}
      className={`am-card ${className}`}
    >
      <h2 className="am-tab" id={`am-title-${id}`}>
        <Icon aria-hidden="true" /> {title}
      </h2>
      {children}
    </section>
  );
}

function Photo({ page, base, field, label, documentPhoto = false, banner = false }) {
  const { url, note } = imageSource(page, field, base);
  const [failedUrl, setFailedUrl] = useState("");
  const broken = Boolean(url && failedUrl === url);
  const visible = Boolean(url && !broken);
  const canZoom = documentPhoto && visible;
  const title = typeof page.cta_title === "string" ? page.cta_title.trim() : "";

  return (
    <figure
      className={[
        "am-photo",
        documentPhoto ? "am-document" : "",
        banner ? "am-banner" : "",
        visible ? "am-has-image" : "",
      ].join(" ")}
    >
      {visible ? (
        <img src={url} alt={label} onError={() => setFailedUrl(url)} />
      ) : (
        <div className="am-empty">
          <FiImage aria-hidden="true" />
          <strong>{label}</strong>
          <small>{broken ? "آدرس ثبت شده، اما فایل باز نشد." : note}</small>
          {broken && (
            <button type="button" onClick={() => setFailedUrl("")}>
              تلاش دوباره
            </button>
          )}
        </div>
      )}

      {banner && visible && (
        <figcaption className="am-banner-copy">
          {title && <strong>{title}</strong>}
          <a href="/consultation" target="_blank" rel="noreferrer">
            درخواست مشاوره <FiArrowLeft aria-hidden="true" />
          </a>
        </figcaption>
      )}

      {/* بنرِ دارای تصویر، پیش‌نمایش است؛ ویرایش آن از پایین صفحه انجام می‌شود. */}
      {(!banner || !visible) && (
        <a
          className="am-photo-action"
          href={canZoom ? url : adminUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={canZoom ? "بزرگ‌نمایی تصویر مدرک" : `مدیریت ${label} در جنگو`}
        >
          {canZoom ? <FiZoomIn /> : <FiEdit3 />}
          {canZoom ? "بزرگ‌نمایی تصویر" : visible ? "تغییر تصویر" : "مدیریت تصویر"}
        </a>
      )}
    </figure>
  );
}

function PhotoCard({
  id, title, icon, page, base, fields, field, label, documentPhoto = false,
}) {
  return (
    <Card id={id} title={title} icon={icon} className="am-photo-card">
      <div className="am-copy">
        <FieldList page={page} fields={fields} stacked={documentPhoto} />
      </div>
      <Photo
        page={page} base={base} field={field}
        label={label} documentPhoto={documentPhoto}
      />
    </Card>
  );
}

export default function AdminAbout() {
  // همان داده‌ای که PanelLayout داشبورد گرفته؛ درخواست تکراری نمی‌فرستیم.
  const { about, refresh } = useOutletContext();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const active = hash.slice(1);
  const page = about.data;
  const base = about.base;

  useEffect(() => {
    if (about.state !== "ok" || !sections.some(([id]) => id === active)) return;
    const target = document.getElementById(active);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
  }, [active, about.state]);

  return (
    <div className="am-page" dir="rtl" lang="fa">
      <header className="am-heading">
        <div className="am-heading-copy">
          <h1>مدیریت درباره ما</h1>
          <p>تغییرات این بخش مربوط به همان یک صفحه است.</p>
        </div>
        <a className="am-button am-preview" href="/About" target="_blank" rel="noreferrer">
          <FiEye /> مشاهده نسخه فعلی سایت
        </a>
      </header>

      {about.state === "loading" && (
        <p className="am-notice" role="status">در حال دریافت محتوای درباره ما…</p>
      )}

      {about.state === "error" && (
        <div className="am-notice" role="alert">
          <strong>محتوای صفحه دریافت نشد.</strong>
          <p>{about.message}</p>
          <button className="am-button" type="button" onClick={refresh}>
            <FiRefreshCw /> تلاش دوباره
          </button>
        </div>
      )}

      {about.state === "ok" && page && (
        <>
          <label className="am-mobile-jump">
            رفتن به بخش
            <select
              value={sections.some(([id]) => id === active) ? active : ""}
              onChange={(event) => navigate(`/panel/about#${event.target.value}`)}
            >
              <option value="" disabled>انتخاب بخش</option>
              {sections.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>

          <div className="am-grid">
            <Card id="intro" title="معرفی بالای صفحه" icon={FiImage} className="am-intro">
              <div className="am-copy">
                <FieldList page={page} fields={[
                  ["hero_eyebrow", "عبارت معرفی"],
                  ["hero_title", "عنوان اصلی"],
                ]} />
              </div>
              <div className="am-intro-middle">
                <FieldList stacked page={page} fields={[
                  ["hero_subtitle", "زیرعنوان"],
                  ["body", "پاراگراف معرفی"],
                ]} />
              </div>
              <Photo page={page} base={base} field="hero_image" label="تصویر معرفی" />
            </Card>

            <PhotoCard
              id="founder" title="معرفی مؤسس" icon={FiUser}
              page={page} base={base} field="founder_photo" label="تصویر مؤسس"
              fields={[
                ["founder_label", "عبارت معرفی"],
                ["founder_name", "نام مؤسس"],
                ["founder_role", "سمت"],
                ["founder_motto", "شعار"],
                ["founder_bio", "زندگی‌نامه"],
              ]}
            />

            <PhotoCard
              id="certificate" title="مدرک مؤسس" icon={FiShield}
              page={page} base={base} field="certificate_image" label="تصویر مدرک"
              documentPhoto
              fields={[
                ["certificate_label", "عبارت بالای مدرک"],
                ["certificate_title", "عنوان مدرک"],
              ]}
            />

            <Card id="values" title="ارزش‌های مجموعه" icon={FiHeart} className="am-values-card">
              <div className="am-values">
                {typeof page.values_title === "string" && page.values_title.trim() &&
                  page.values_title.trim() !== "ارزش‌های مجموعه" && (
                    <p className="am-values-heading">{page.values_title}</p>
                  )}
                {valueIcons.map((Icon, index) => (
                  <article key={index}>
                    <Icon aria-hidden="true" />
                    <h3>{textValue(page, `value_${index + 1}_title`)}</h3>
                    <p>{textValue(page, `value_${index + 1}_description`)}</p>
                  </article>
                ))}
              </div>
            </Card>

            <PhotoCard
              id="story" title="داستان ما" icon={FiBookOpen}
              page={page} base={base} field="story_image" label="تصویر داستان"
              fields={[
                ["story_label", "عبارت بخش"],
                ["story_title", "عنوان داستان"],
                ["story_body", "روایت مجموعه"],
              ]}
            />

            <Card id="cta" title="دعوت به اقدام" icon={FiVolume2} className="am-cta">
              <div className="am-banner-label">
                <span>عنوان</span>
                <small>{textValue(page, "cta_title")}</small>
              </div>
              <Photo page={page} base={base} field="cta_image" label="تصویر بنر" banner />
            </Card>

            <PhotoCard
              id="craft" title="کیفیت و کارگاه" icon={FiSettings}
              page={page} base={base} field="craft_image" label="تصویر کارگاه"
              fields={[
                ["craft_label", "عبارت بخش"],
                ["craft_title", "عنوان بخش"],
                ["craft_body", "توضیحات"],
              ]}
            />

            <Card id="home-summary" title="خلاصه صفحه خانه" icon={FiHome} className="am-home">
              <p className="am-home-text">
                {Object.prototype.hasOwnProperty.call(page, "home_summary")
                  ? textValue(page, "home_summary")
                  : "برای مشاهده یا تغییر خلاصهٔ صفحهٔ خانه، مدیریت جنگو را باز کنید."}
              </p>
              <p className="am-home-note">
                <FiInfo /> این متن مستقل از داستان مجموعه است و برای صفحهٔ خانه استفاده می‌شود.
              </p>
            </Card>
          </div>

          {active === "media" && (
            <Card id="media" title="تصاویر و مدرک" icon={FiImage} className="am-media">
              <nav aria-label="رفتن به جایگاه تصویر">
                {mediaSlots.map(({ key, label, id }) => (
                  <Link key={key} className="am-button" to={`/panel/about#${id}`}>
                    {label}
                  </Link>
                ))}
              </nav>
            </Card>
          )}

          <footer className="am-footer">
            <span><FiCheckCircle /> نمایش محتوای ثبت‌شده · فقط‌خواندنی</span>
            <div>
              <button className="am-button" type="button" onClick={refresh}>
                <FiRefreshCw /> بازخوانی
              </button>
              <a className="am-button am-primary" href={adminUrl} target="_blank" rel="noreferrer">
                <FiEdit3 /> ویرایش در مدیریت جنگو
              </a>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
