
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowLeft,
  Truck,
  RefreshCw,
  ShieldCheck,
  Headphones,
  Award,
  Zap,
  Monitor,
  Laptop,
  Smartphone,
  Watch,
  Gamepad2,
  Camera,
  Cable,
  Tv
} from "lucide-react";

import { products, categories } from "../data/products";
import ProductCard from "../components/products/ProductCard";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";
import { asset } from "../utils/asset";

/* =========================================
   CATEGORY ICONS
========================================= */

const iconMap = {
  computers: Monitor,
  laptops: Laptop,
  phones: Smartphone,
  tablets: Monitor,
  tv: Tv,
  watches: Watch,
  audio: Headphones,
  gaming: Gamepad2,
  consoles: Gamepad2,
  monitors: Monitor,
  cameras: Camera,
  accessories: Cable
};

/* =========================================
   CATEGORY IMAGES
========================================= */

const categoryImages = {
  computers: asset("/images/categories/computers.jpg"),
  laptops: asset("/images/categories/laptops.jpg"),
  phones: asset("/images/categories/phones.jpg"),
  tablets: asset("/images/categories/tablets.jpg"),
  tv: asset("/images/categories/tv.jpg"),
  watches: asset("/images/categories/watches.jpg"),
  audio: asset("/images/categories/Audio&Earbuds.jpg"),
  gaming: asset("/images/categories/gaming.jpg"),
  consoles: asset("/images/categories/consoles.jpg"),
  monitors: asset("/images/categories/monitors.jpg"),
  cameras: asset("/images/categories/cameras.jpg"),
  accessories: asset("/images/categories/accessories.jpg")
};

/* =========================================
   FLASH SALE COUNTDOWN
========================================= */

const SALE_DURATION = 48 * 60 * 60 * 1000;
const SALE_END_KEY = "computer-core-flash-sale-end";

function getSaleEnd() {
  const saved = Number(localStorage.getItem(SALE_END_KEY));

  if (saved && saved > Date.now()) {
    return saved;
  }

  const next = Date.now() + SALE_DURATION;

  localStorage.setItem(SALE_END_KEY, String(next));

  return next;
}

function getCountdown(endTime) {
  const remaining = Math.max(0, endTime - Date.now());

  return [
    [Math.floor(remaining / 86400000), "days"],
    [Math.floor((remaining % 86400000) / 3600000), "hours"],
    [Math.floor((remaining % 3600000) / 60000), "minutes"],
    [Math.floor((remaining % 60000) / 1000), "seconds"]
  ];
}

/* =========================================
   HOME PAGE TRANSLATIONS
========================================= */

const homeCopy = {
  en: {
    all: "All Products",
    ourProducts: "Our Products",
    curated: "Explore our collection",
    choose: "Explore the collection and discover your next upgrade.",
    categories: "Shop by Category",
    featured: "Featured Selection",
    noProducts: "No products in this category yet.",
    viewAll: "View All",
    flash: "Limited-time Offers",
    upTo: "Technology deals worth exploring",
    flashText: "Explore selected offers across the Computer Core collection.",
    shopDeals: "Explore Deals",
    bestSellers: "Best Sellers",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds"
  },

  fa: {
    all: "همه محصولات",
    ourProducts: "محصولات ما",
    curated: "مجموعه منتخب Computer Core",
    choose: "محصولات منتخب را در مجموعه Computer Core ببینید.",
    categories: "خرید بر اساس دسته‌بندی",
    featured: "منتخب فروشگاه",
    noProducts: "در این دسته هنوز محصولی ثبت نشده است.",
    viewAll: "مشاهده همه",
    flash: "پیشنهادهای محدود",
    upTo: "فرصت‌های جذاب دنیای فناوری",
    flashText: "پیشنهادهای منتخب Computer Core را بررسی کنید.",
    shopDeals: "مشاهده پیشنهادها",
    bestSellers: "پرفروش‌ترین محصولات",
    days: "روز",
    hours: "ساعت",
    minutes: "دقیقه",
    seconds: "ثانیه"
  },

  ja: {
    all: "All Products",
    ourProducts: "Our Products",
    curated: "Explore our collection",
    choose: "Explore the collection and discover your next upgrade.",
    categories: "Shop by Category",
    featured: "Featured Selection",
    noProducts: "No products in this category yet.",
    viewAll: "View All",
    flash: "Limited-time Offers",
    upTo: "Technology deals worth exploring",
    flashText: "Explore selected offers across the collection.",
    shopDeals: "Explore Deals",
    bestSellers: "Best Sellers",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds"
  },

  zh: {
    all: "全部商品",
    ourProducts: "精选商品",
    curated: "探索我们的产品系列",
    choose: "探索精选产品系列。",
    categories: "按类别选购",
    featured: "精选推荐",
    noProducts: "此类别暂无商品。",
    viewAll: "查看全部",
    flash: "限时优惠",
    upTo: "值得探索的科技优惠",
    flashText: "查看 Computer Core 精选优惠。",
    shopDeals: "查看优惠",
    bestSellers: "热门商品",
    days: "天",
    hours: "小时",
    minutes: "分钟",
    seconds: "秒"
  }
};

/* =========================================
   CATEGORY CARD
========================================= */

function CategoryCard({ category, t, copy }) {
  const Icon = iconMap[category.id] || Monitor;

  return (
    <Link
      to={`/shop?category=${category.id}`}
      className="category-banner"
    >
      <img
        src={categoryImages[category.id]}
        alt={t(`cat_${category.id}`)}
        loading="lazy"
      />

      <span className="category-banner-shade" />

      <span className="category-banner-icon">
        <Icon size={20} />
      </span>

      <span className="category-banner-copy">
        <strong>{t(`cat_${category.id}`)}</strong>
        <small>{copy.curated}</small>
      </span>

      <span className="category-banner-arrow">
        <ArrowRight size={18} />
      </span>
    </Link>
  );
}

/* =========================================
   HOME PAGE
========================================= */

export default function Home() {
  const { t, language, isRTL } = useLanguage();

  const copy = homeCopy[language] || homeCopy.en;

  /* -----------------------------------------
     STATES
  ----------------------------------------- */

  const [saleEnd, setSaleEnd] = useState(() => getSaleEnd());

  const [countdown, setCountdown] = useState(
    () => getCountdown(saleEnd)
  );

  const [selectedCategory, setSelectedCategory] = useState("all");

  /* -----------------------------------------
     FLASH SALE TIMER
  ----------------------------------------- */

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (Date.now() >= saleEnd) {
        const next = Date.now() + SALE_DURATION;

        localStorage.setItem(SALE_END_KEY, String(next));

        setSaleEnd(next);
        setCountdown(getCountdown(next));
      } else {
        setCountdown(getCountdown(saleEnd));
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [saleEnd]);

  /* -----------------------------------------
     FILTERED PRODUCTS
  ----------------------------------------- */

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return products.slice(0, 12);
    }

    return products
      .filter(
        (product) => product.category === selectedCategory
      )
      .slice(0, 12);
  }, [selectedCategory]);

  /* -----------------------------------------
     BEST SELLERS
  ----------------------------------------- */

  const bestSellers = useMemo(() => {
    return [...products]
      .sort(
        (a, b) => (b.reviews || 0) - (a.reviews || 0)
      )
      .slice(0, 4);
  }, []);

  /* =========================================
     RENDER
  ========================================= */

  return (
    <main>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <div className="home-visual-section">

        <section className="hero-section">

          <div className="hero-content">

            <span className="hero-tag">
              <Zap size={14} />
              {t("heroTag")}
            </span>

            <h1>
              {t("heroTitle")}
              <span>{t("heroTitleAccent")}</span>
            </h1>

            <p>{t("heroText")}</p>

            <div className="hero-buttons">

              <Link to="/shop" className="primary-button">
                {t("shopNow")}

                {isRTL ? (
                  <ArrowLeft size={17} />
                ) : (
                  <ArrowRight size={17} />
                )}
              </Link>

              <Link to="/shop" className="secondary-button">
                {t("exploreCollection")}
              </Link>

            </div>

          </div>

          {/* FREE SHIPPING FLOATING BANNER */}

          <div className="shipping-floating">

            <Truck size={30} />

            <div>
              <strong>{t("freeShipping")}</strong>
              <span>{t("acrossStore")}</span>
            </div>

          </div>

        </section>

        {/* =====================================
            BENEFITS SECTION
        ===================================== */}

        <section className="benefits-bar">

          <div className="benefit-item">
            <Truck />

            <div>
              <strong>{t("freeShipping")}</strong>
              <small>{t("freeShippingThreshold")}</small>
            </div>
          </div>

          <div className="benefit-item">
            <RefreshCw />

            <div>
              <strong>{t("easyReturns")}</strong>
              <small>{t("hassleFree")}</small>
            </div>
          </div>

          <div className="benefit-item">
            <ShieldCheck />

            <div>
              <strong>{t("securePayment")}</strong>
              <small>{t("protectedCheckout")}</small>
            </div>
          </div>

          <div className="benefit-item">
            <Headphones />

            <div>
              <strong>{t("support")}</strong>
              <small>{t("dedicatedSupport")}</small>
            </div>
          </div>

          <div className="benefit-item">
            <Award />

            <div>
              <strong>{t("officialWarranty")}</strong>
              <small>{t("qualityProducts")}</small>
            </div>
          </div>

        </section>

      </div>

      {/* =====================================
          SHOP BY CATEGORY
          AUTOMATIC INFINITE MARQUEE
      ===================================== */}

      <section className="content-section redesigned-section">

        <div className="section-heading redesigned-heading category-section-heading">

          <div>
            <h2>{copy.categories}</h2>
            <p>{copy.choose}</p>
          </div>

        </div>

        <div className="category-marquee">

          <div className="category-marquee-track">

            {/* ORIGINAL CATEGORY ITEMS */}

            <div className="category-marquee-group">

              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  t={t}
                  copy={copy}
                />
              ))}

            </div>

            {/* DUPLICATE ITEMS FOR INFINITE ANIMATION */}

            <div
              className="category-marquee-group"
              aria-hidden="true"
              inert={true}
            >

              {categories.map((category) => (
                <CategoryCard
                  key={`duplicate-${category.id}`}
                  category={category}
                  t={t}
                  copy={copy}
                />
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          OUR PRODUCTS
          STATIC PRODUCT GRID
      ===================================== */}

      <section className="content-section redesigned-section products-showcase">

        <div className="section-heading redesigned-heading">

          <div>
            <h2>{copy.ourProducts}</h2>
            <p>{copy.choose}</p>
          </div>

          <Link
            to="/shop"
            className="view-all redesigned-view-all"
          >
            {copy.viewAll}

            {isRTL ? (
              <ArrowLeft size={15} />
            ) : (
              <ArrowRight size={15} />
            )}
          </Link>

        </div>

        {/* PRODUCT CATEGORY FILTERS */}

        <div
          className="product-category-tabs"
          role="group"
          aria-label={copy.categories}
        >

          <button
            type="button"
            className={
              selectedCategory === "all" ? "active" : ""
            }
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
          >
            {copy.all}
          </button>

          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={
                selectedCategory === category.id ? "active" : ""
              }
              aria-pressed={
                selectedCategory === category.id
              }
              onClick={() => setSelectedCategory(category.id)}
            >
              {t(`cat_${category.id}`)}
            </button>
          ))}

        </div>

        {/* STATIC PRODUCTS */}

        {visibleProducts.length > 0 ? (

          <div className="products-grid home-products-grid">

            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <div className="product-rail-empty">
            {copy.noProducts}
          </div>

        )}

      </section>

      {/* =====================================
          FLASH SALE
      ===================================== */}

      <section className="flash-sale redesigned-flash-sale">

        <div className="flash-content">

          <span>
            <Zap size={14} />
            {copy.flash}
          </span>

          <h2>{copy.upTo}</h2>

          <p>{copy.flashText}</p>

          <Link
            to="/shop/deals"
            className="primary-button"
          >
            {copy.shopDeals}

            {isRTL ? (
              <ArrowLeft size={16} />
            ) : (
              <ArrowRight size={16} />
            )}
          </Link>

        </div>

        {/* COUNTDOWN */}

        <div className="flash-countdown">

          {countdown.map(([number, labelKey]) => (
            <div
              className="countdown-box"
              key={labelKey}
            >
              <strong>
                {String(number).padStart(2, "0")}
              </strong>

              <small>{copy[labelKey]}</small>
            </div>
          ))}

        </div>

      </section>

      {/* =====================================
          BEST SELLERS
      ===================================== */}

      <section className="content-section redesigned-section">

        <div className="section-heading redesigned-heading">

          <div>
            <h2>{copy.bestSellers}</h2>
          </div>

          <Link
            to="/shop/best-sellers"
            className="view-all redesigned-view-all"
          >
            {copy.viewAll}

            {isRTL ? (
              <ArrowLeft size={15} />
            ) : (
              <ArrowRight size={15} />
            )}
          </Link>

        </div>

        <div className="best-sellers-grid">

          {bestSellers.map((product) => (
            <Link
              to={`/product/${product.id}`}
              className="best-seller-card"
              key={product.id}
            >

              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
              />

              <div>

                <strong>{product.name}</strong>

                <span className="stars">
                  ★★★★★
                </span>

                <b>
                  {formatPrice(product.price, language)}
                </b>

              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* =====================================
          BRANDS
      ===================================== */}

      <section className="brands-section redesigned-brands">

        {[
          "Apple",
          "Samsung",
          "Sony",
          "Anker",
          "JBL",
          "Logitech",
          "Dell",
          "Lenovo"
        ].map((brand) => (

          <Link
            key={brand}
            to={`/brand/${encodeURIComponent(brand.toLowerCase())}`}
            className="brand-link"
          >
            {brand}
          </Link>

        ))}

      </section>

    </main>
  );
}
