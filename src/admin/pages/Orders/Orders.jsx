
import React, { useState } from "react";
import { Truck } from "lucide-react";
import "./Orders.css";

const orders = [
  {
    id: "۲۰۸۱",
    product: "میز جلو مبلی",
    amount: "۴,۸۰۰,۰۰۰",
    status: "آماده‌سازی",
    payment: "موفق",
    image: "/product/mizejolomobli.png",
    quantity: "۱ عدد / گردویی",
    total: "۴,۸۰۰,۰۰۰",
    discount: "۰",
    shipping: "پست کرایه",
    paid: "۴,۸۰۰,۰۰۰ تومان",
    tracking: "",
    shippingMethod: "ارسال شهری",
  },
  {
    id: "۲۰۸۰",
    product: "قفسه چوبی",
    amount: "۱,۶۰۰,۰۰۰",
    status: "ارسال‌شده",
    payment: "موفق",
  },
  {
    id: "۲۰۷۹",
    product: "کتابخانه",
    amount: "۶,۹۰۰,۰۰۰",
    status: "متوقف",
    payment: "ناموفق",
  },
  {
    id: "۲۰۷۸",
    product: "میز تلویزیون",
    amount: "۷,۲۰۰,۰۰۰",
    status: "تحویل‌شده",
    payment: "موفق",
  },
  {
    id: "۲۰۷۷",
    product: "میز غذاخوری",
    amount: "۸,۳۰۰,۰۰۰",
    status: "در انتظار",
    payment: "در انتظار",
  },
  {
    id: "۲۰۷۶",
    product: "کمد چوبی",
    amount: "۵,۴۰۰,۰۰۰",
    status: "تحویل‌شده",
    payment: "موفق",
  },
];

const tabs = [
  { id: "all", label: "همه سفارش‌ها" },
  { id: "preparing", label: "آماده‌سازی" },
  { id: "sent", label: "ارسال‌شده" },
  { id: "delivered", label: "فروخته" },
];

function Orders() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedOrderId, setSelectedOrderId] = useState("۲۰۸۱");
  const [trackingCode, setTrackingCode] = useState("");

  const selectedOrder =
    orders.find((order) => order.id === selectedOrderId) || orders[0];

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "preparing") return order.status === "آماده‌سازی";
    if (activeTab === "sent") return order.status === "ارسال‌شده";
    if (activeTab === "delivered") return order.status === "تحویل‌شده";
    return true;
  });

  return (
    <div className="gs-admin-orders" dir="rtl">
      <div className="gs-orders-heading">
        <div>
          <h1>سفارش‌های فروشگاه</h1>
          <p>وضعیت مالی و ارسال هر خرید را جداگانه بررسی کنید.</p>
        </div>
      </div>

      <div className="gs-orders-tabs">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="gs-orders-layout">
        <section className="gs-orders-table-card">
          <h2>سفارش‌های اخیر</h2>

          <div className="gs-orders-table-wrap">
            <table className="gs-orders-table">
              <thead>
                <tr>
                  <th>سفارش</th>
                  <th>مبلغ - تومان</th>
                  <th>ارسال</th>
                  <th>پرداخت</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className={
                      selectedOrderId === order.id ? "selected" : ""
                    }
                    onClick={() => setSelectedOrderId(order.id)}
                  >
                    <td>
                      <strong>{order.id}</strong>
                      <span>{order.product}</span>
                    </td>
                    <td>{order.amount}</td>
                    <td>{order.status}</td>
                    <td>
                      <span
                        className={`gs-order-payment ${
                          order.payment === "موفق"
                            ? "success"
                            : order.payment === "ناموفق"
                            ? "failed"
                            : "pending"
                        }`}
                      >
                        <i />
                        {order.payment}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="4" className="gs-orders-no-result">
                      سفارشی در این وضعیت وجود ندارد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="gs-order-receipt">
          <h2>رسید سفارش {selectedOrder.id}</h2>

          <div className="gs-order-product">
            <div className="gs-order-product-info">
              <h3>{selectedOrder.product}</h3>
              <p>{selectedOrder.quantity || "۱ عدد"}</p>
            </div>

            {selectedOrder.image && (
              <img
                src={selectedOrder.image}
                alt={selectedOrder.product}
                className="gs-order-product-image"
              />
            )}
          </div>

          <div className="gs-order-receipt-details">
            <div>
              <span>جمع اقلام</span>
              <strong>{selectedOrder.total || selectedOrder.amount}</strong>
            </div>
            <div>
              <span>تخفیف</span>
              <strong>{selectedOrder.discount || "۰"}</strong>
            </div>
            <div>
              <span>ارسال</span>
              <strong>{selectedOrder.shipping || "طبق سفارش"}</strong>
            </div>
            <div>
              <span>مبلغ پرداختی</span>
              <strong className="gs-order-paid">
                {selectedOrder.paid || `${selectedOrder.amount} تومان`}
              </strong>
            </div>
          </div>

          <div className="gs-order-receipt-field">
            <label htmlFor="gs-shipping-method">روش تحویل</label>
            <div>{selectedOrder.shippingMethod || "روش ارسال ثبت‌شده"}</div>
          </div>

          <div className="gs-order-receipt-field">
            <label htmlFor="gs-tracking-code">کد رهگیری</label>
            <input
              id="gs-tracking-code"
              type="text"
              placeholder="کد مرسوله را وارد کنید"
              value={trackingCode}
              onChange={(event) => setTrackingCode(event.target.value)}
            />
          </div>

          <button className="gs-order-submit" type="button">
            <Truck size={17} />
            ثبت ارسال
          </button>
        </aside>
      </div>

      <p className="gs-orders-demo-note">
        اطلاعات این صفحه نمونه و نمایشی است؛ عملیات پرداخت و ارسال به سرویس واقعی متصل نیست.
      </p>
    </div>
  );
}

export default Orders;
