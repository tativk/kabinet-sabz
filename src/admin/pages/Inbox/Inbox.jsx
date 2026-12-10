
import React, { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import "./Inbox.css";

const initialConversations = [
  {
    id: 1,
    name: "لیلا نوری",
    initial: "ل",
    subject: "انتخاب رنگ برای آشپزخانه",
    time: "۱۰:۲۴",
    unread: true,
    color: "green",
    caseNumber: "۱۰۴۲",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "برای آشپزخانه کم‌نور کدام رنگ را پیشنهاد می‌کنید؟",
        time: "۱۰:۲۴",
      },
      {
        id: 2,
        sender: "admin",
        text: "تصویر آشپزخانه رسید. نمونه‌های روشن را بررسی می‌کنیم.",
        time: "۱۰:۳۱",
      },
    ],
  },
  {
    id: 2,
    name: "آرمان مرادی",
    initial: "آ",
    subject: "هماهنگی زمان بازدید",
    time: "۰۹:۴۵",
    unread: false,
    color: "sand",
    caseNumber: "۱۰۴۰",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "برای بازدید پروژه چه زمانی مناسب است؟",
        time: "۰۹:۴۵",
      },
    ],
  },
  {
    id: 3,
    name: "ناهید احمدی",
    initial: "ن",
    subject: "پیگیری سفارش فروشگاه",
    time: "دیروز",
    unread: false,
    color: "blue",
    caseNumber: "۲۰۸۱",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "سلام، وضعیت سفارش من به کجا رسید؟",
        time: "دیروز",
      },
    ],
  },
  {
    id: 4,
    name: "رامین شریفی",
    initial: "ر",
    subject: "استعلام روکش چوبی",
    time: "دیروز",
    unread: false,
    color: "peach",
    caseNumber: "۱۰۴۱",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "برای روکش چوبی چه نمونه‌هایی موجود است؟",
        time: "دیروز",
      },
    ],
  },
];

function Inbox() {
  const [activeTab, setActiveTab] = useState("inbox");
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState(1);
  const [reply, setReply] = useState("");

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId
  );

  const selectConversation = (id) => {
    setSelectedId(id);
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: false }
          : conversation
      )
    );
  };

  const sendReply = () => {
    const message = reply.trim();
    if (!message) return;

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === selectedId
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                {
                  id: Date.now(),
                  sender: "admin",
                  text: message,
                  time: "اکنون",
                },
              ],
              subject: message,
              time: "اکنون",
            }
          : conversation
      )
    );

    setReply("");
  };

  return (
    <div className="gs-admin-inbox" dir="rtl">
      <div className="gs-inbox-heading">
        <div>
          <h1>پیام‌ها و مشتریان</h1>
          <p>گفتگوها را با سوابق مشتری و پرونده مرتبط دنبال کنید.</p>
        </div>
      </div>

      <div className="gs-inbox-tabs">
        <button
          type="button"
          className={activeTab === "inbox" ? "active" : ""}
          onClick={() => setActiveTab("inbox")}
        >
          صندوق پیام
        </button>
        <button
          type="button"
          className={activeTab === "customers" ? "active" : ""}
          onClick={() => setActiveTab("customers")}
        >
          مشتریان
        </button>
        <button
          type="button"
          className={activeTab === "history" ? "active" : ""}
          onClick={() => setActiveTab("history")}
        >
          نشانی‌ها و سوابق
        </button>
      </div>

      {activeTab === "inbox" ? (
        <div className="gs-inbox-layout">
          <aside className="gs-inbox-conversations">
            <div className="gs-inbox-list-heading">
              <h2>گفتگوها</h2>
              <span>
                {conversations.filter((item) => item.unread).length.toLocaleString("fa-IR")}
                {" "}خوانده‌نشده
              </span>
            </div>

            <div className="gs-inbox-list">
              {conversations.map((conversation) => (
                <button
                  type="button"
                  key={conversation.id}
                  className={`gs-inbox-conversation ${
                    selectedId === conversation.id ? "selected" : ""
                  }`}
                  onClick={() => selectConversation(conversation.id)}
                >
                  <span
                    className={`gs-inbox-avatar ${conversation.color}`}
                  >
                    {conversation.initial}
                  </span>

                  <span className="gs-inbox-conversation-content">
                    <strong>{conversation.name}</strong>
                    <span>{conversation.subject}</span>
                  </span>

                  <span className="gs-inbox-conversation-time">
                    {conversation.time}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <section className="gs-inbox-chat">
            <div className="gs-inbox-chat-header">
              <h2>گفتگو با {selectedConversation.name}</h2>
              <span>پرونده {selectedConversation.caseNumber}</span>
            </div>

            <div className="gs-inbox-messages">
              <div className="gs-inbox-day">امروز</div>

              {selectedConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`gs-inbox-message ${
                    message.sender === "admin" ? "outgoing" : "incoming"
                  }`}
                >
                  <p>{message.text}</p>
                  <span>
                    {message.sender === "customer"
                      ? selectedConversation.name
                      : "سارا رضایی"}
                    {" "} · {message.time}
                  </span>
                </div>
              ))}
            </div>

            <form
              className="gs-inbox-reply"
              onSubmit={(event) => {
                event.preventDefault();
                sendReply();
              }}
            >
              <label htmlFor="gs-inbox-reply-input">پاسخ به مشتری</label>
              <input
                id="gs-inbox-reply-input"
                type="text"
                placeholder="متن پاسخ را بنویسید..."
                value={reply}
                onChange={(event) => setReply(event.target.value)}
              />

              <button type="submit" disabled={!reply.trim()}>
                <Send size={16} />
                ارسال پاسخ
              </button>
            </form>
          </section>
        </div>
      ) : (
        <div className="gs-inbox-placeholder">
          <MessageSquare size={27} />
          <h2>
            {activeTab === "customers" ? "فهرست مشتریان" : "نشانی‌ها و سوابق"}
          </h2>
          <p>این بخش در مرحله تکمیل صفحات مشتریان پیاده‌سازی می‌شود.</p>
        </div>
      )}

      <p className="gs-inbox-demo-note">
        اطلاعات این صفحه نمونه و نمایشی است؛ پیام‌ها به سرویس واقعی ارسال نمی‌شوند.
      </p>
    </div>
  );
}

export default Inbox;
