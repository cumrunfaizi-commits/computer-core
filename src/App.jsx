import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import {
  Cpu,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Headphones,
  ShoppingBag
} from "lucide-react";

import { CartProvider } from "./context/CartContext";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import Header from "./components/layout/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Brand from "./pages/Brand";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import VideoPage from "./pages/auth/VideoPage";
import StaticPage from "./pages/StaticPage";

const footerContent = {
  en: {
    tagline: "Technology, thoughtfully selected.",
    description:
      "Discover carefully selected computers, smart devices and everyday technology — all in one place.",
    explore: "Explore",
    home: "Home",
    shop: "Shop all products",
    newArrivals: "New arrivals",
    bestSellers: "Best sellers",
    company: "Company",
    about: "About Computer Core",
    contact: "Contact us",
    cart: "Shopping cart",
    promise: "The Computer Core standard",
    promiseOne: "A focused destination for modern technology.",
    promiseTwo: "A clear and comfortable shopping experience.",
    promiseThree: "A store experience designed around your needs.",
    discover: "Discover the collection",
    copyright: "All rights reserved.",
    backTop: "Back to top"
  },
  fa: {
    tagline: "فناوری، با انتخابی هوشمندانه.",
    description:
      "مجموعه‌ای منتخب از کامپیوترها، دستگاه‌های هوشمند و تجهیزات دیجیتال را در یک تجربه خرید یکپارچه کشف کنید.",
    explore: "دسترسی سریع",
    home: "صفحه اصلی",
    shop: "مشاهده محصولات",
    newArrivals: "تازه‌واردها",
    bestSellers: "پرفروش‌ها",
    company: "درباره ما",
    about: "داستان Computer Core",
    contact: "ارتباط با ما",
    cart: "سبد خرید",
    promise: "استاندارد Computer Core",
    promiseOne: "مقصدی تخصصی برای دنیای فناوری.",
    promiseTwo: "تجربه‌ای ساده و شفاف برای انتخاب محصول.",
    promiseThree: "طراحی تجربه فروشگاه با تمرکز بر نیاز شما.",
    discover: "مشاهده مجموعه محصولات",
    copyright: "تمامی حقوق محفوظ است.",
    backTop: "بازگشت به بالا"
  },
  ja: {
    tagline: "テクノロジーを、よりスマートに。",
    description:
      "コンピューター、スマートデバイス、デジタル製品をひとつの場所でご覧ください。",
    explore: "Explore",
    home: "Home",
    shop: "All products",
    newArrivals: "New arrivals",
    bestSellers: "Best sellers",
    company: "Company",
    about: "About Computer Core",
    contact: "Contact us",
    cart: "Shopping cart",
    promise: "The Computer Core standard",
    promiseOne: "A destination for modern technology.",
    promiseTwo: "A clear and comfortable shopping experience.",
    promiseThree: "Designed around your needs.",
    discover: "Discover the collection",
    copyright: "All rights reserved.",
    backTop: "Back to top"
  },
  zh: {
    tagline: "科技之选，智慧之选。",
    description:
      "在这里探索精选电脑、智能设备和日常数码产品。",
    explore: "快速导航",
    home: "首页",
    shop: "全部商品",
    newArrivals: "新品",
    bestSellers: "热销商品",
    company: "关于我们",
    about: "关于 Computer Core",
    contact: "联系我们",
    cart: "购物车",
    promise: "Computer Core 标准",
    promiseOne: "专注现代科技产品。",
    promiseTwo: "清晰便捷的购物体验。",
    promiseThree: "以您的需求为中心。",
    discover: "探索产品系列",
    copyright: "版权所有。",
    backTop: "返回顶部"
  }
};

function Footer() {
  const { language, isRTL } = useLanguage();
  const copy = footerContent[language] || footerContent.en;

  return (
    <footer className={`site-footer redesigned-footer ${isRTL ? "footer-rtl" : ""}`}>
      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />

      <div className="footer-topline">
        <div className="footer-brand-lockup">
          <span className="footer-logo-mark"><Cpu size={23} /></span>
          <div>
            <strong>Computer <span>Core</span></strong>
            <small>{copy.tagline}</small>
          </div>
        </div>

        <Link to="/shop" className="footer-discover-link">
          {copy.discover}
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="footer-main redesigned-footer-main">
        <div className="footer-intro">
          <span className="footer-kicker">COMPUTER CORE / DIGITAL STORE</span>
          <p>{copy.description}</p>
          <div className="footer-trust-note">
            <ShieldCheck size={17} />
            <span>{copy.promise}</span>
          </div>
        </div>

        <div className="footer-column">
          <h3>{copy.explore}</h3>
          <Link to="/">{copy.home}</Link>
          <Link to="/shop">{copy.shop}</Link>
          <Link to="/shop/best-sellers">{copy.bestSellers}</Link>
        </div>

        <div className="footer-column">
          <h3>{copy.company}</h3>
          <Link to="/about">{copy.about}</Link>
          <Link to="/contact">{copy.contact}</Link>
          <Link to="/cart">{copy.cart}</Link>
        </div>

        <div className="footer-standard">
          <h3>{copy.promise}</h3>
          <div><Sparkles size={16} /><span>{copy.promiseOne}</span></div>
          <div><ShoppingBag size={16} /><span>{copy.promiseTwo}</span></div>
          <div><Headphones size={16} /><span>{copy.promiseThree}</span></div>
        </div>
      </div>

      <div className="footer-bottom redesigned-footer-bottom">
        <span>© {new Date().getFullYear()} Computer Core. {copy.copyright}</span>
        <Link to="/">{copy.backTop} <ArrowUpRight size={13} /></Link>
      </div>
    </footer>
  );
}

function StoreLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <LanguageProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<StoreLayout><Home /></StoreLayout>} />
            <Route path="/shop" element={<StoreLayout><Shop /></StoreLayout>} />
            <Route path="/shop/new-arrivals" element={<StoreLayout><Shop /></StoreLayout>} />
            <Route path="/shop/best-sellers" element={<StoreLayout><Shop /></StoreLayout>} />
            <Route path="/shop/deals" element={<StoreLayout><Shop /></StoreLayout>} />
            <Route path="/brand/:brand" element={<StoreLayout><Brand /></StoreLayout>} />
            <Route path="/product/:id" element={<StoreLayout><ProductDetails /></StoreLayout>} />
            <Route path="/cart" element={<StoreLayout><Cart /></StoreLayout>} />
            <Route path="/login" element={<Auth mode="login" />} />
            <Route path="/register" element={<Auth mode="register" />} />
            <Route path="/welcome-video" element={<VideoPage />} />
            <Route path="/about" element={<StoreLayout><StaticPage type="about" /></StoreLayout>} />
            <Route path="/contact" element={<StoreLayout><StaticPage type="contact" /></StoreLayout>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CartProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}