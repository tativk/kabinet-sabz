import React, { useRef, useState } from "react";
import {
  FiMessageCircle,
  FiFeather,
  FiFileText,
  FiCalendar,
  FiPhone,
  FiHeadphones,
  FiUser,
  FiList,
  FiEdit2,
  FiUploadCloud,
  FiLock,
  FiArrowLeft,
  FiLoader,
  FiCheck,
  FiX,
} from "react-icons/fi";
import "./Consultation.css";
import Header from "../components/Header";
import Footer from "../components/Footer";


const steps = [
  [
    FiFileText,
    "بررسی اطلاعات",
    "اطلاعات ثبت‌شده توسط کارشناسان ما بررسی می‌شود.",
  ],
  [
    FiPhone,
    "تماس کارشناس",
    "کارشناس چوب سبز برای بررسی و مشاوره با شما تماس می‌گیرد.",
  ],
  [
    FiCalendar,
    "هماهنگی بازدید یا برآورد اولیه",
    "در صورت نیاز، زمان بازدید از محل یا ارائه برآورد اولیه هماهنگ می‌شود.",
  ],
];
const states = [
  [
    "busy",
    FiLoader,
    "در حال ارسال",
    "در حال ارسال اطلاعات. لطفاً منتظر بمانید…",
  ],
  ["error", FiX, "خطای فرم", "لطفاً اطلاعات خواسته‌شده را به‌درستی وارد کنید."],
  ["success", FiCheck, "ثبت موفق", "درخواست شما با موفقیت ثبت شد."],
];
const digits = (s) =>
  s
    .replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632));
const Split = ({ desktop, mobile }) => (
  <>
    <span className="cq-desktop">{desktop}</span>
    <span className="cq-mobile">{mobile}</span>
  </>
);
export default function Consultation() {
  const [file, setFile] = useState(null),
    [status, setStatus] = useState(""),
    [error, setError] = useState(""),
    [drag, setDrag] = useState(false);
  const picker = useRef(null),
    busy = status === "busy";
  function fail(text) {
    setError(text);
    setStatus("error");
  }
  function choose(f) {
    if (!f) return;
    if (!/\.(png|jpe?g|pdf)$/i.test(f.name)) {
      setFile(null);
      picker.current.value = "";
      fail("فایل باید JPG، PNG یا PDF باشد.");
      return;
    }
    setFile(f);
    setStatus("");
  }
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget,
      data = new FormData(form);
    const phone = digits(data.get("mobile").trim());
    if (!data.get("full_name").trim() || !/^09\d{9}$/.test(phone)) {
      fail("نام و شماره موبایل ۱۱ رقمی با شروع ۰۹ را بررسی کنید.");
      return;
    }
    data.set("mobile", phone);
    if (file) data.set("attachment", file);
    const endpoint = process.env.REACT_APP_CONSULTATION_API;
    if (!endpoint) {
      fail("ارسال درخواست هنوز فعال نشده است. لطفاً تلفنی تماس بگیرید.");
      return;
    }
    setStatus("busy");
    try {
      const r = await fetch(endpoint, { method: "POST", body: data });
      if (!r.ok || r.headers.get("content-type")?.includes("text/html"))
        throw new Error();
      form.reset();
      setFile(null);
      setStatus("success");
    } catch {
      fail("ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.");
    }
  }
  return (
    <main
      dir="rtl"
      lang="fa"
      className="cq"
      style={{
        "--cq-wide": "url('/images/Home/04-hero-dream-kitchen.png')",
        "--cq-narrow": "url('/images/Home/about-kitchen-photo.png')",
      }}>
        <Header />
      <section className="cq-hero">
        <div>
          <h1>درخواست مشاوره</h1>
          <p>برای بررسی فضای خود، درخواست مشاوره ثبت کنید.</p>
        </div>
      </section>
      <div className="cq-wrap">
        <section className="cq-card cq-intro">
          <i>
            <Split desktop={<FiMessageCircle />} mobile={<FiFeather />} />
          </i>
          <div>
            <h2>مشاوره اولیه چوب سبز</h2>
            <p>
              اطلاعات اولیه را ثبت کنید تا کارشناسان چوب سبز برای بررسی و
              راهنمایی با شما تماس بگیرند.
            </p>
          </div>
        </section>
        <div className="cq-layout">
          <form
            className="cq-card cq-form"
            onSubmit={submit}
            onInvalid={() => fail("لطفاً فیلدهای ضروری فرم را تکمیل کنید.")}
            onChange={(e) => {
              if (!busy && e.target.type !== "file") setStatus("");
            }}
          >
            <h2>
              <i>
                <FiFileText />
              </i>
              فرم درخواست مشاوره
            </h2>
            <fieldset disabled={busy}>
              <div className="cq-pair">
                <label>
                  نام و نام خانوادگی
                  <span>
                    <FiUser />
                    <input
                      name="full_name"
                      required
                      autoComplete="name"
                      placeholder="مثلاً علی محمدی"
                    />
                  </span>
                </label>
                <label>
                  شماره موبایل
                  <span>
                    <FiPhone />
                    <input
                      type="tel"
                      name="mobile"
                      required
                      autoComplete="tel"
                      placeholder="مثلاً ۰۹۱۲۳۴۶۷۸۹۰"
                    />
                  </span>
                </label>
              </div>
              <label>
                <Split desktop="نوع درخواست مشاوره" mobile="نوع خدمت موردنظر" />
                <span>
                  <FiList />
                  <select name="service" required defaultValue="">
                    <option value="" disabled>
                      لطفاً انتخاب کنید
                    </option>
                    {[
                      "طراحی کابینت",
                      "دکوراسیون چوبی",
                      "انتخاب رنگ و متریال",
                      "پوشش دیوار",
                      "سایر",
                    ].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </span>
              </label>
              <label>
                توضیح کوتاه درباره نیاز شما
                <span>
                  <FiEdit2 />
                  <textarea
                    name="description"
                    maxLength={300}
                    placeholder="خلاصه‌ای درباره فضای خود و آنچه نیاز دارید بنویسید…"
                  />
                </span>
              </label>
              <label>
                آپلود تصویر یا فایل اختیاری
                <span
                  className={"cq-drop" + (drag ? " over" : "")}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDrag(true);
                  }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDrag(false);
                    if (!busy) choose(e.dataTransfer.files[0]);
                  }}
                >
                  <input
                    ref={picker}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => choose(e.target.files[0])}
                  />
                  <FiUploadCloud />
                  <b>
                    {file ? (
                      file.name
                    ) : (
                      <Split
                        desktop="فایل خود را اینجا انتخاب کنید"
                        mobile="برای انتخاب فایل کلیک کنید"
                      />
                    )}
                  </b>
                  <small>
                    <Split
                      desktop="فرمت فایل: JPG، PNG، PDF"
                      mobile="یا فایل را اینجا بکشید و رها کنید."
                    />
                  </small>
                </span>
              </label>
              <div className="cq-actions">
                <button>
                  ثبت درخواست مشاوره <FiArrowLeft />
                </button>
                <small>
                  <FiLock /> اطلاعات شما فقط برای پیگیری درخواست مشاوره استفاده
                  می‌شود.
                </small>
              </div>
            </fieldset>
          </form>
          <section className="cq-card cq-steps">
            <h2>بعد از ثبت درخواست چه اتفاقی می‌افتد؟</h2>
            <ol>
              {steps.map(([Icon, title, body], i) => (
                <li key={title}>
                  <i>
                    <Icon />
                  </i>
                  <div>
                    <h3>
                      {"۱۲۳"[i]}. {title}
                    </h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="cq-card cq-contact">
            <h2>
              <i>
                <Split desktop={<FiHeadphones />} mobile={<FiPhone />} />
              </i>
              ارتباط سریع‌تر
            </h2>
            <p>شماره تماس چوب سبز</p>
            <a
              href={
                "tel:" +
                (process.env.REACT_APP_CONTACT_PHONE || "+982112345678")
              }
            >
              <FiPhone />
              <Split desktop="با ما تماس بگیرید" mobile="تماس تلفنی" />
              <FiArrowLeft />
            </a>
          </section>
        </div>
        <div className="cq-states">
          {states.map(([id, Icon, title, text]) => (
            <div
              key={id}
              className={"cq-state " + id + (status === id ? " active" : "")}
            >
              <i>
                <Icon />
              </i>
              <div>
                <strong>{title}</strong>
                <small>
                  {id === "error" && status === "error" ? error : text}
                </small>
              </div>
            </div>
          ))}
        </div>
        <span className="cq-sr" role="status">
          {status === "error"
            ? error
            : states.find((s) => s[0] === status)?.[2]}
        </span>
      </div>
      <Footer />
    </main>
  );

}

