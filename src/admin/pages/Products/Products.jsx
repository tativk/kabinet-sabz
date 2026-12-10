
import React, { useMemo, useState } from "react";
import { Plus, Package, ChevronLeft } from "lucide-react";
import "./Products.css";

const initialProducts = [
  {
    id: 1,
    name: "میز جلو مبلی",
    price: "۴,۸۰۰,۰۰۰",
    stock: 4,
    category: "میز و صندلی",
    image: "/images/Portfolio/portfolio-gallery-01.jpg",
  },
  {
    id: 2,
    name: "میز تلویزیون",
    price: "۷,۲۰۰,۰۰۰",
    stock: 3,
    category: "میز و کنسول",
    image: "/images/Portfolio/portfolio-project-tvwall.jpg",
  },
  {
    id: 3,
    name: "کتابخانه",
    price: "۶,۹۰۰,۰۰۰",
    stock: 0,
    category: "کتابخانه و قفسه",
    image: "/images/Portfolio/portfolio-project-library.jpg",
  },
  {
    id: 4,
    name: "کمد چوبی",
    price: "۵,۴۰۰,۰۰۰",
    stock: 5,
    category: "کمد و کلوزت",
    image: "/images/Portfolio/portfolio-project-closet.jpg",
  },
  {
    id: 5,
    name: "کابینت آشپزخانه",
    price: "۲۸,۵۰۰,۰۰۰",
    stock: 2,
    category: "کابینت",
    image: "/images/Portfolio/portfolio-project-kitchen-modern.jpg",
  },
  {
    id: 6,
    name: "سرویس خواب",
    price: "۱۸,۲۰۰,۰۰۰",
    stock: 8,
    category: "اتاق خواب",
    image: "/images/Portfolio/portfolio-project-bedroom.jpg",
  },
];

function Products() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeCategory, setActiveCategory] = useState("همه دسته‌ها");

  const categories = useMemo(
    () => ["همه دسته‌ها", ...new Set(initialProducts.map((item) => item.category))],
    []
  );

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "low" && product.stock > 0 && product.stock <= 3) ||
        (activeFilter === "out" && product.stock === 0);

      const matchesCategory =
        activeCategory === "همه دسته‌ها" ||
        product.category === activeCategory;

      return matchesFilter && matchesCategory;
    });
  }, [activeFilter, activeCategory]);

  const getStockLabel = (stock) => {
    if (stock === 0) return "ناموجود";
    return `موجودی: ${stock} عدد`;
  };

  const getStockClass = (stock) => {
    if (stock === 0) return "out";
    if (stock <= 3) return "low";
    return "available";
  };

  return (
    <section className="gs-admin-products">
      <div className="gs-products-heading">
        <div>
          <h1>محصولات فروشگاه</h1>
          <p>اطلاعات کاتالوگ، تنوع و موجودی را در یک نگاه بررسی کنید.</p>
        </div>

        <button className="gs-products-add" type="button">
          <Plus size={18} />
          افزودن محصول
        </button>
      </div>

      <div className="gs-products-toolbar">
        <div className="gs-products-filters">
          <button
            type="button"
            className={activeFilter === "all" ? "active" : ""}
            onClick={() => setActiveFilter("all")}
          >
            همه محصولات
          </button>

          <button
            type="button"
            className={activeFilter === "low" ? "active" : ""}
            onClick={() => setActiveFilter("low")}
          >
            کم‌موجودی
          </button>

          <button
            type="button"
            className={activeFilter === "out" ? "active" : ""}
            onClick={() => setActiveFilter("out")}
          >
            ناموجود
          </button>
        </div>

        <select
          className="gs-products-category"
          value={activeCategory}
          onChange={(event) => setActiveCategory(event.target.value)}
          aria-label="فیلتر دسته‌بندی محصولات"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "همه دسته‌ها" ? "دسته‌بندی‌ها" : category}
            </option>
          ))}
        </select>
      </div>

      <div className="gs-products-grid">
        {filteredProducts.map((product) => (
          <article className="gs-product-card" key={product.id}>
            <div className="gs-product-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="gs-product-image"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <span className={`gs-product-stock ${getStockClass(product.stock)}`}>
                <i />
                {getStockLabel(product.stock)}
              </span>
            </div>

            <div className="gs-product-info">
              <div>
                <h2>{product.name}</h2>
                <p>{product.price} تومان</p>
              </div>

              <span className="gs-product-category">{product.category}</span>
            </div>

            <div className="gs-product-card-footer">
              <span>کد محصول: {String(product.id).padStart(3, "0")}</span>
              <ChevronLeft size={18} />
            </div>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="gs-products-empty">
          <Package size={32} />
          <h2>محصولی پیدا نشد</h2>
          <p>با تغییر فیلترها می‌توانید محصولات دیگر را ببینید.</p>
        </div>
      )}

      <p className="gs-products-demo-note">
        اطلاعات و موجودی محصولات در این صفحه نمونه و نمایشی است.
      </p>
    </section>
  );
}

export default Products;
