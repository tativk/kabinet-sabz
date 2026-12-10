
import React, { useState } from "react";
import {
  Plus,
  Check,
  ChevronLeft,
  Truck,
  Package,
  ShoppingBag,
  Tag,
  MapPin,
} from "lucide-react";
import "./Commerce.css";

const initialShipping = [
  {
    id: 1,
    title: "ارسال شهری",
    description: "برای شهرهای تعیین‌شده؛ با ثبت کد رهگیری.",
    icon: "truck",
    status: "فعال",
    coverage: "استان و شهرهای منتخب",
    cost: "تعرفه تأییدشده",
    delivery: "بازه مصوب فروشگاه",
    checkout: "فقط نشانی‌های محدوده فعال",
  },
  {
    id: 2,
    title: "باربری",
    description: "برای سفارش‌های حجیم و مقصدهای منتخب.",
    icon: "package",
    status: "پیش‌نویس",
    coverage: "شهرهای تحت پوشش باربری",
    cost: "محاسبه بر اساس مقصد",
    delivery: "هماهنگی با باربری",
    checkout: "پس از تأیید هزینه",
  },
  {
    id: 3,
    title: "تحویل حضوری",
    description: "تحویل در کارگاه با هماهنگی قبلی.",
    icon: "bag",
    status: "در بازبینی",
    coverage: "محل کارگاه",
    cost: "بدون هزینه ارسال",
    delivery: "با هماهنگی قبلی",
    checkout: "فقط با هماهنگی",
  },
];

const initialDiscounts = [
  {
    id: 1,
    code: "SABZ10",
    title: "تخفیف خرید اول",
    amount: "۱۰٪",
    status: "فعال",
  },
  {
    id: 2,
    code: "WELCOME",
    title: "تخفیف خوش‌آمدگویی",
    amount: "۵٪",
    status: "پیش‌نویس",
  },
];

const initialCoverage = [
  { id: 1, province: "تهران", cities: "تهران، پردیس، شهریار", status: "فعال" },
  { id: 2, province: "البرز", cities: "کرج، فردیس، هشتگرد", status: "فعال" },
  { id: 3, province: "اصفهان", cities: "اصفهان، خمینی‌شهر", status: "پیش‌نویس" },
];

function ShippingIcon({ type, size = 28 }) {
  if (type === "package") return <Package size={size} strokeWidth={1.5} />;
  if (type === "bag") return <ShoppingBag size={size} strokeWidth={1.5} />;
  return <Truck size={size} strokeWidth={1.5} />;
}

function Commerce() {
  const [activeTab, setActiveTab] = useState("shipping");
  const [shipping, setShipping] = useState(initialShipping);
  const [activeShippingId, setActiveShippingId] = useState(1);
  const [discounts, setDiscounts] = useState(initialDiscounts);
  const [activeDiscountId, setActiveDiscountId] = useState(1);
  const [coverage, setCoverage] = useState(initialCoverage);
  const [activeCoverageId, setActiveCoverageId] = useState(1);
  const [saved, setSaved] = useState(false);

  const activeShipping = shipping.find((item) => item.id === activeShippingId);
  const activeDiscount = discounts.find((item) => item.id === activeDiscountId);
  const activeCoverage = coverage.find((item) => item.id === activeCoverageId);

  const updateShipping = (field, value) => {
    setShipping((items) =>
      items.map((item) =>
        item.id === activeShippingId ? { ...item, [field]: value } : item
      )
    );
    setSaved(false);
  };

  const updateDiscount = (field, value) => {
    setDiscounts((items) =>
      items.map((item) =>
        item.id === activeDiscountId ? { ...item, [field]: value } : item
      )
    );
    setSaved(false);
  };

  const updateCoverage = (field, value) => {
    setCoverage((items) =>
      items.map((item) =>
        item.id === activeCoverageId ? { ...item, [field]: value } : item
      )
    );
    setSaved(false);
  };

  const addShipping = () => {
    const item = {
      id: Date.now(),
      title: "روش ارسال جدید",
      description: "توضیحات روش ارسال را وارد کنید.",
      icon: "truck",
      status: "پیش‌نویس",
      coverage: "",
      cost: "",
      delivery: "",
      checkout: "",
    };
    setShipping((items) => [...items, item]);
    setActiveShippingId(item.id);
    setSaved(false);
  };

  const addDiscount = () => {
    const item = {
      id: Date.now(),
      code: "NEWCODE",
      title: "کد تخفیف جدید",
      amount: "۰٪",
      status: "پیش‌نویس",
    };
    setDiscounts((items) => [...items, item]);
    setActiveDiscountId(item.id);
    setSaved(false);
  };

  const addCoverage = () => {
    const item = {
      id: Date.now(),
      province: "استان جدید",
      cities: "",
      status: "پیش‌نویس",
    };
    setCoverage((items) => [...items, item]);
    setActiveCoverageId(item.id);
    setSaved(false);
  };

  const saveChanges = () => setSaved(true);

  const tabs = [
    { id: "shipping", label: "روش‌های ارسال" },
    { id: "discounts", label: "کدهای تخفیف" },
    { id: "coverage", label: "محدوده پوشش" },
  ];

  return (
    <div className="gs-commerce" dir="rtl">
      <div className="gs-commerce-heading">
        <div>
          <h1>ارسال و تخفیف</h1>
          <p>
            روش تحویل، محدوده پوشش و قواعد تسویه فروشگاه را تنظیم کنید.
          </p>
        </div>

        <button
          type="button"
          className="gs-commerce-add-button"
          onClick={
            activeTab === "shipping"
              ? addShipping
              : activeTab === "discounts"
              ? addDiscount
              : addCoverage
          }
        >
          <Plus size={18} />
          {activeTab === "shipping"
            ? "روش ارسال جدید"
            : activeTab === "discounts"
            ? "کد تخفیف جدید"
            : "محدوده جدید"}
        </button>
      </div>

      <div className="gs-commerce-tabs">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            className={`gs-commerce-tab ${
              activeTab === tab.id ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab(tab.id);
              setSaved(false);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "shipping" && (
        <div className="gs-commerce-layout">
          <section className="gs-commerce-editor">
            {activeShipping && (
              <>
                <h2>تنظیمات {activeShipping.title}</h2>

                <div className="gs-commerce-fields">
                  <div className="gs-commerce-field">
                    <label htmlFor="shipping-title">عنوان روش ارسال</label>
                    <input
                      id="shipping-title"
                      value={activeShipping.title}
                      onChange={(event) =>
                        updateShipping("title", event.target.value)
                      }
                    />
                  </div>

                  <div className="gs-commerce-field">
                    <label htmlFor="shipping-coverage">محدوده پوشش</label>
                    <input
                      id="shipping-coverage"
                      value={activeShipping.coverage}
                      onChange={(event) =>
                        updateShipping("coverage", event.target.value)
                      }
                    />
                  </div>

                  <div className="gs-commerce-field">
                    <label htmlFor="shipping-cost">مبنای هزینه</label>
                    <select
                      id="shipping-cost"
                      value={activeShipping.cost}
                      onChange={(event) =>
                        updateShipping("cost", event.target.value)
                      }
                    >
                      <option>تعرفه تأییدشده</option>
                      <option>محاسبه بر اساس مقصد</option>
                      <option>بدون هزینه ارسال</option>
                      <option>پس از تأیید هزینه</option>
                      <option>توافق با مشتری</option>
                    </select>
                  </div>

                  <div className="gs-commerce-field">
                    <label htmlFor="shipping-delivery">زمان تحویل</label>
                    <input
                      id="shipping-delivery"
                      value={activeShipping.delivery}
                      onChange={(event) =>
                        updateShipping("delivery", event.target.value)
                      }
                    />
                  </div>

                  <div className="gs-commerce-field">
                    <label htmlFor="shipping-checkout">
                      نمایش در تسویه‌حساب
                    </label>
                    <select
                      id="shipping-checkout"
                      value={activeShipping.checkout}
                      onChange={(event) =>
                        updateShipping("checkout", event.target.value)
                      }
                    >
                      <option>فقط نشانی‌های محدوده فعال</option>
                      <option>پس از تأیید هزینه</option>
                      <option>فقط با هماهنگی</option>
                      <option>نمایش برای همه مشتریان</option>
                    </select>
                  </div>

                  <div className="gs-commerce-field">
                    <label htmlFor="shipping-status">وضعیت روش</label>
                    <select
                      id="shipping-status"
                      value={activeShipping.status}
                      onChange={(event) =>
                        updateShipping("status", event.target.value)
                      }
                    >
                      <option>فعال</option>
                      <option>پیش‌نویس</option>
                      <option>در بازبینی</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  className="gs-commerce-save-button"
                  onClick={saveChanges}
                >
                  <Check size={17} />
                  {saved ? "تغییرات ثبت شد" : "ذخیره روش ارسال"}
                </button>
              </>
            )}
          </section>

          <section className="gs-commerce-list">
            {shipping.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`gs-commerce-shipping-card ${
                  activeShippingId === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveShippingId(item.id);
                  setSaved(false);
                }}
              >
                <span className="gs-commerce-shipping-icon">
                  <ShippingIcon type={item.icon} />
                </span>

                <span className="gs-commerce-shipping-copy">
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                  <span
                    className={`gs-commerce-status ${
                      item.status === "فعال"
                        ? "active-status"
                        : item.status === "پیش‌نویس"
                        ? "draft-status"
                        : "review-status"
                    }`}
                  >
                    <i />
                    {item.status}
                  </span>
                </span>

                <ChevronLeft className="gs-commerce-card-arrow" size={19} />
              </button>
            ))}
          </section>
        </div>
      )}

      {activeTab === "discounts" && (
        <div className="gs-commerce-layout">
          <section className="gs-commerce-editor">
            {activeDiscount && (
              <>
                <h2>تنظیمات کد تخفیف</h2>
                <div className="gs-commerce-fields">
                  <div className="gs-commerce-field">
                    <label htmlFor="discount-title">عنوان تخفیف</label>
                    <input
                      id="discount-title"
                      value={activeDiscount.title}
                      onChange={(event) =>
                        updateDiscount("title", event.target.value)
                      }
                    />
                  </div>
                  <div className="gs-commerce-field">
                    <label htmlFor="discount-code">کد تخفیف</label>
                    <input
                      id="discount-code"
                      dir="ltr"
                      value={activeDiscount.code}
                      onChange={(event) =>
                        updateDiscount("code", event.target.value)
                      }
                    />
                  </div>
                  <div className="gs-commerce-field">
                    <label htmlFor="discount-amount">میزان تخفیف</label>
                    <input
                      id="discount-amount"
                      value={activeDiscount.amount}
                      onChange={(event) =>
                        updateDiscount("amount", event.target.value)
                      }
                    />
                  </div>
                  <div className="gs-commerce-field">
                    <label htmlFor="discount-status">وضعیت کد</label>
                    <select
                      id="discount-status"
                      value={activeDiscount.status}
                      onChange={(event) =>
                        updateDiscount("status", event.target.value)
                      }
                    >
                      <option>فعال</option>
                      <option>پیش‌نویس</option>
                      <option>غیرفعال</option>
                    </select>
                  </div>
                </div>
                <button
                  type="button"
                  className="gs-commerce-save-button"
                  onClick={saveChanges}
                >
                  <Check size={17} />
                  {saved ? "تغییرات ثبت شد" : "ذخیره کد تخفیف"}
                </button>
              </>
            )}
          </section>

          <section className="gs-commerce-list">
            {discounts.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`gs-commerce-shipping-card ${
                  activeDiscountId === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveDiscountId(item.id);
                  setSaved(false);
                }}
              >
                <span className="gs-commerce-shipping-icon">
                  <Tag size={27} strokeWidth={1.5} />
                </span>
                <span className="gs-commerce-shipping-copy">
                  <strong>{item.title}</strong>
                  <small dir="ltr">{item.code} · {item.amount}</small>
                  <span
                    className={`gs-commerce-status ${
                      item.status === "فعال" ? "active-status" : "draft-status"
                    }`}
                  >
                    <i />
                    {item.status}
                  </span>
                </span>
                <ChevronLeft className="gs-commerce-card-arrow" size={19} />
              </button>
            ))}
          </section>
        </div>
      )}

      {activeTab === "coverage" && (
        <div className="gs-commerce-layout">
          <section className="gs-commerce-editor">
            {activeCoverage && (
              <>
                <h2>تنظیمات محدوده پوشش</h2>
                <div className="gs-commerce-fields">
                  <div className="gs-commerce-field">
                    <label htmlFor="coverage-province">استان</label>
                    <input
                      id="coverage-province"
                      value={activeCoverage.province}
                      onChange={(event) =>
                        updateCoverage("province", event.target.value)
                      }
                    />
                  </div>
                  <div className="gs-commerce-field">
                    <label htmlFor="coverage-cities">شهرهای تحت پوشش</label>
                    <textarea
                      id="coverage-cities"
                      rows="3"
                      value={activeCoverage.cities}
                      onChange={(event) =>
                        updateCoverage("cities", event.target.value)
                      }
                    />
                  </div>
                  <div className="gs-commerce-field">
                    <label htmlFor="coverage-status">وضعیت محدوده</label>
                    <select
                      id="coverage-status"
                      value={activeCoverage.status}
                      onChange={(event) =>
                        updateCoverage("status", event.target.value)
                      }
                    >
                      <option>فعال</option>
                      <option>پیش‌نویس</option>
                    </select>
                  </div>
                </div>
                <button
                  type="button"
                  className="gs-commerce-save-button"
                  onClick={saveChanges}
                >
                  <Check size={17} />
                  {saved ? "تغییرات ثبت شد" : "ذخیره محدوده"}
                </button>
              </>
            )}
          </section>

          <section className="gs-commerce-list">
            {coverage.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`gs-commerce-shipping-card ${
                  activeCoverageId === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCoverageId(item.id);
                  setSaved(false);
                }}
              >
                <span className="gs-commerce-shipping-icon">
                  <MapPin size={27} strokeWidth={1.5} />
                </span>
                <span className="gs-commerce-shipping-copy">
                  <strong>{item.province}</strong>
                  <small>{item.cities}</small>
                  <span
                    className={`gs-commerce-status ${
                      item.status === "فعال" ? "active-status" : "draft-status"
                    }`}
                  >
                    <i />
                    {item.status}
                  </span>
                </span>
                <ChevronLeft className="gs-commerce-card-arrow" size={19} />
              </button>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

export default Commerce;
