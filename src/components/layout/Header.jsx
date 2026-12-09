
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  X,
  ChevronDown,
  Cpu,
  Languages
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import { categories } from "../../data/products";

const brandList = [
  "Apple",
  "Samsung",
  "Sony",
  "Anker",
  "JBL",
  "Logitech",
  "Dell",
  "Lenovo"
];

const languageOptions = [
  { value: "en", label: "English" },
  { value: "fa", label: "فارسی" },
  { value: "ja", label: "日本語" },
  { value: "zh", label: "中文" }
];

export default function Header() {
  const { totalItems } = useCart();
  const { language, setLanguage, t } = useLanguage();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    localStorage.removeItem("computer-core-theme");
  }, []);

  useEffect(() => {
    if (!categoriesOpen) return;

    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setCategoriesOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setCategoriesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [categoriesOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    setCategoriesOpen(false);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      closeMenu();
    }
  };

  const links = [
    { key: "home", path: "/", exact: true },
    { key: "shop", path: "/shop", exact: true },
    { key: "bestSellers", path: "/shop/best-sellers" }
  ];

  const isSelected = (link) => {
    if (link.path === "/") {
      return location.pathname === "/";
    }

    if (link.exact) {
      return location.pathname === link.path;
    }

    return location.pathname === link.path;
  };

  return (
    <header className="site-header">
      <div className="header-inner">

        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Cpu size={27} />
          </span>
          <span>
            Computer <b>Core</b>
          </span>
        </Link>

        <nav className={`main-nav ${mobileOpen ? "nav-open" : ""}`}>
          <div className="mobile-nav-heading">
            <span>{t("menuTitle")}</span>
            <small>{t("menuSubtitle")}</small>
          </div>

          {links.map((link) => (
            <Link
              key={link.key}
              to={link.path}
              onClick={closeMenu}
              className={`nav-link ${isSelected(link) ? "active" : ""}`}
            >
              {t(link.key)}
            </Link>
          ))}

          <div
            className={`nav-dropdown ${categoriesOpen ? "is-open" : ""}`}
            ref={dropdownRef}
          >
            <button
              className="nav-link nav-dropdown-trigger"
              type="button"
              onClick={() => setCategoriesOpen((current) => !current)}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
            >
              <span>{t("categories")}</span>
              <ChevronDown className="dropdown-chevron" size={15} />
            </button>

            <div
              className="nav-dropdown-menu"
              aria-hidden={!categoriesOpen}
            >
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/shop?category=${category.id}`}
                  onClick={closeMenu}
                  tabIndex={categoriesOpen ? 0 : -1}
                >
                  {t(`cat_${category.id}`)}
                </Link>
              ))}

              <div className="dropdown-divider" />

              {brandList.map((brand) => (
                <Link
                  key={brand}
                  to={`/brand/${encodeURIComponent(brand.toLowerCase())}`}
                  onClick={closeMenu}
                  tabIndex={categoriesOpen ? 0 : -1}
                >
                  {brand}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="header-actions">

          <form className="header-search" onSubmit={handleSearch}>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("search")}
              aria-label={t("search")}
            />
            <button type="submit" aria-label={t("search")}>
              <Search size={20} />
            </button>
          </form>

          <label className="language-select-wrap" aria-label="Language">
            <Languages size={16} />

            <select
              className="language-select"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown className="language-chevron" size={12} />
          </label>

          <Link
            to="/login"
            className="header-icon"
            aria-label={t("account")}
          >
            <UserRound size={21} />
          </Link>

          <Link
            to="/cart"
            className="header-icon cart-header-icon"
            aria-label={t("cart")}
          >
            <ShoppingCart size={21} />
            <span className="cart-count">{totalItems}</span>
          </Link>

          <button
            className="mobile-menu-button"
            type="button"
            onClick={() => {
              setMobileOpen((current) => !current);
              setCategoriesOpen(false);
            }}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>
    </header>
  );
}
