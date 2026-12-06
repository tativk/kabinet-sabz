import React, { useEffect, useState } from "react";
import {
  FiActivity,
  FiAlertCircle,
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiDatabase,
  FiEdit3,
  FiExternalLink,
  FiFileText,
  FiGrid,
  FiHome,
  FiImage,
  FiInfo,
  FiLogOut,
  FiMenu,
  FiRefreshCw,
  FiShield,
  FiUser,
  FiX,
  FiZap,
} from "react-icons/fi";
import "./AdminDashboard.css";

const publicRoot = (process.env.PUBLIC_URL || "").replace(/\/$/, "");

const logo = `${publicRoot}/images/logo.png`;
const leaf = `${publicRoot}/images/Terms/terms-leaf.png`;

// عکس تزئینی داشبورد است، نه تصویر ثبت‌شده برای صفحهٔ درباره ما.
const kitchen = `${publicRoot}/images/Home/about-kitchen-photo.png`;

export const aboutEndpoint = new URL(
  process.env.REACT_APP_ABOUT_API_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://127.0.0.1:8000/api/v1/about/"
      : "/api/v1/about/"),
  window.location.origin
);

const healthEndpoint = new URL("/api/v1/health/", aboutEndpoint).href;

export const adminUrl = new URL("/admin/content/aboutpage/", aboutEndpoint).href;

export const mediaSlots = [
  { key: "hero_image", label: "تصویر معرفی", id: "intro" },
  { key: "founder_photo", label: "تصویر مؤسس", id: "founder" },
  { key: "certificate_image", label: "تصویر مدرک", id: "certificate" },
  { key: "story_image", label: "تصویر داستان", id: "story" },
  { key: "craft_image", label: "تصویر کارگاه", id: "craft" },
  { key: "cta_image", label: "تصویر دعوت به اقدام", id: "cta" },
];

const loading = { state: "loading", data: null, message: "", time: null };

function usePanelResource(url, kind, revision) {
  const [resource, setResource] = useState(loading);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => controller.abort(), 12000);

    setResource(loading);

    async function load() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          cache: "no-store",
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404 && kind === "about"
              ? "مسیر یا رکورد درباره ما پیدا نشد."
              : `سرور خطای ${response.status} برگرداند.`
          );
        }

        const data = await response.json();
        const valid =
          kind === "health"
            ? data?.status === "ok"
            : typeof data?.hero_title === "string";

        if (!valid) throw new Error("ساختار پاسخ با قرارداد پنل سازگار نیست.");

        if (active) {
          setResource({
            state: "ok",
            data,
            base: response.url || url,
            message: "",
            time: Date.now(),
          });
        }
      } catch (error) {
        if (!active) return;
        const message =
          error.name === "AbortError"
            ? "مهلت دریافت پاسخ تمام شد."
            : error instanceof TypeError
              ? "اتصال به بک‌اند برقرار نشد."
              : error instanceof SyntaxError
                ? "سرور به‌جای JSON پاسخ دیگری فرستاد."
                : error.message;

        setResource({ state: "error", data: null, message, time: Date.now() });
      } finally {
        window.clearTimeout(timer);
      }
    }

    load();
    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [url, kind, revision]);

  return resource;
}

export function useAdminResources() {
  const [revision, setRevision] = useState(0);
  const about = usePanelResource(aboutEndpoint.href, "about", revision);
  const health = usePanelResource(healthEndpoint, "health", revision);
  const refresh = () => setRevision((value) => value + 1);
  return { about, health, refresh };
}

function formatTime(value) {
  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);
}

function StatusCard({ icon: Icon, title, value, detail, tone = "neutral" }) {
  return (
    <article className="wd-card wd-status">
      <div>
        <h2>{title}</h2>
        <strong className={`wd-status-value ${tone}`}>
          {tone === "good" && <FiCheckCircle />}
          {tone === "bad" && <FiAlertCircle />}
          {value}
        </strong>
        <small>{detail}</small>
      </div>
      <span className="wd-status-icon"><Icon aria-hidden="true" /></span>
    </article>
  );
}

function ResourceCard({ resource, icon, title, success }) {
  const { state, time, message } = resource;

  return (
    <StatusCard
      icon={icon}
      title={title}
      tone={state === "ok" ? "good" : state === "error" ? "bad" : "neutral"}
      value={state === "ok" ? success : state === "error" ? "دریافت نشد" : "در حال بررسی…"}
      detail={message || (time ? `آخرین بررسی: ساعت ${formatTime(time)}` : "منتظر پاسخ سرور")}
    />
  );
}

function Shortcut({ icon: Icon, label, hash, onSelectAboutSection }) {
  return (
    <button className="wd-shortcut" type="button" onClick={() => onSelectAboutSection(hash)}>
      <Icon className="wd-shortcut-icon" />
      <strong>{label}</strong>
      <span><FiChevronLeft /></span>
    </button>
  );
}

export default function AdminDashboard({ about, health, refresh, onSelectAboutSection, onOpenAbout }) {
  const page = about.data;

  const completeMediaKeys =
    page &&
    mediaSlots.every(({ key }) => page[key] === null || typeof page[key] === "string");

  const imageCount = completeMediaKeys
    ? mediaSlots.filter(({ key }) => Boolean(page[key]?.trim())).length
    : null;

  const waiting = about.state === "loading" || health.state === "loading";
  const healthy = about.state === "ok" && health.state === "ok";
  const failed = about.state === "error" || health.state === "error";

  const summary =
    about.state === "loading"
      ? "در حال دریافت معرفی مجموعه…"
      : about.state === "error"
        ? "متن معرفی از سرور دریافت نشد."
        : typeof page.body !== "string"
          ? "متن معرفی در پاسخ موجود نیست."
          : page.body.trim() || "متن معرفی هنوز ثبت نشده است.";

  return (
    <div className="wd-dashboard">
      <div className="wd-first-row">
        <header className="wd-heading">
          <div className="wd-crumb"><FiHome /> پنل مدیریت <FiChevronLeft /> داشبورد</div>
          <h1><img src={leaf} alt="" /> داشبورد مدیریت</h1>
          <p>محتوای معرفی مجموعه را بررسی و ویرایش کنید.</p>
        </header>

        <section className="wd-card wd-banner">
          <div className="wd-banner-copy">
            <h2>درباره ما</h2>
            <p>
              {page?.hero_title?.trim() || "مدیریت محتوای بخش درباره ما و مشاهده صفحه عمومی سایت."}
            </p>
            <div className="wd-actions">
              <button className="wd-pill wd-primary" type="button" onClick={onOpenAbout}>
                <FiEdit3 /> مدیریت درباره ما
              </button>
              <a className="wd-pill" href="/About" target="_blank" rel="noreferrer">
                <FiExternalLink /> مشاهده صفحه عمومی
              </a>
            </div>
          </div>
          <div className="wd-banner-photo">
            <img src={kitchen} alt="" />
          </div>
        </section>
      </div>

      <section className="wd-status-grid" aria-label="وضعیت منابع" aria-live="polite">
        <ResourceCard resource={health} icon={FiActivity} title="پاسخ‌گویی API" success="فعال" />
        <ResourceCard resource={about} icon={FiDatabase} title="دریافت محتوای درباره ما" success="موفق" />
        <StatusCard
          icon={FiImage}
          title="تصاویر ثبت‌شده"
          value={
            imageCount !== null
              ? `${imageCount.toLocaleString("fa-IR")} از ۶`
              : about.state === "loading" ? "در حال بررسی…" : "نامشخص"
          }
          detail={
            imageCount !== null
              ? "بر اساس آدرس‌های ثبت‌شده در سرور"
              : about.state === "loading" ? "منتظر پاسخ محتوا" : "اطلاعات کامل تصاویر دریافت نشد."
          }
        />
      </section>

      <div className="wd-bottom-grid">
        <section className="wd-card wd-summary">
          <div className="wd-summary-copy">
            <h2><FiInfo /> مشخصات کلی درباره ما</h2>
            <p>{summary}</p>
            <dl className="wd-facts">
              <div><dt>منبع محتوا</dt><dd>درباره ما</dd></div>
              <div><dt>آخرین بررسی</dt><dd>{about.time ? formatTime(about.time) : "—"}</dd></div>
              <div><dt>تصاویر ثبت‌شده</dt><dd>{imageCount === null ? "—" : imageCount.toLocaleString("fa-IR")}</dd></div>
            </dl>
          </div>
          <div className="wd-logo-tile">
            <img src={logo} alt="" />
            <strong>چوب سبز</strong>
          </div>
        </section>

        <section className="wd-card wd-shortcuts">
          <h2><FiZap /> میان‌برها</h2>
          <p>به بخش‌های مهم دسترسی سریع داشته باشید.</p>
          <div className="wd-shortcut-grid">
            <Shortcut icon={FiUser} label="معرفی مؤسس" hash="founder" onSelectAboutSection={onSelectAboutSection} />
            <Shortcut icon={FiBookOpen} label="داستان ما" hash="story" onSelectAboutSection={onSelectAboutSection} />
            <Shortcut icon={FiImage} label="تصاویر و مدرک" hash="media" onSelectAboutSection={onSelectAboutSection} />
          </div>
        </section>
      </div>

      <footer className="wd-system">
        <FiShield className="wd-system-icon" />
        <div aria-live="polite">
          <strong>
            {failed ? "دریافت بعضی اطلاعات نیاز به بررسی دارد." :
              healthy ? "API و محتوای درباره ما در دسترس‌اند." : "در حال بررسی دسترسی…"}
          </strong>
          <p>این بررسی مربوط به پاسخ سرور است، نه سلامت تک‌تک تصاویر.</p>
        </div>
        <button className="wd-pill" type="button" disabled={waiting} onClick={refresh}>
          <FiRefreshCw /> بررسی دوباره
        </button>
      </footer>
    </div>
  );
}
