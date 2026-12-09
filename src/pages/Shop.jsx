import { useMemo, useState } from "react";
import { useSearchParams, Link, useLocation, useNavigate } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/products/ProductCard";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const routeSort = location.pathname.endsWith("/new-arrivals") ? "new" : location.pathname.endsWith("/best-sellers") ? "popular" : location.pathname.endsWith("/deals") ? "discount" : null;
  // category and sort come straight from the URL, so no extra state or effect is needed
  const category = params.get("category") || "all";
  const sort = routeSort || params.get("sort") || "default";
  const [maxPrice, setMaxPrice] = useState(2000);
  const [showFilters, setShowFilters] = useState(false);
  const search = params.get("search") || "";

  const pageTitle = routeSort === "new" ? t("newArrivals") : routeSort === "popular" ? t("bestSellers") : routeSort === "discount" ? t("deals") : t("shop");

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (category !== "all") result = result.filter((p) => p.category === category);
    if (search) result = result.filter((p) => `${p.name} ${p.brand} ${p.description}`.toLowerCase().includes(search.toLowerCase()));
    result = result.filter((p) => p.price <= maxPrice);
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "popular") result.sort((a, b) => b.reviews - a.reviews);
    if (sort === "discount") result.sort((a, b) => (b.oldPrice - b.price) - (a.oldPrice - a.price));
    if (sort === "new") result.reverse();
    return result;
  }, [category, sort, maxPrice, search]);

  const selectCategory = (value) => {
    const next = new URLSearchParams(params);
    if (value === "all") next.delete("category"); else next.set("category", value);
    setParams(next);
  };

  const changeSort = (value) => {
    const next = new URLSearchParams(params);
    if (value === "default") next.delete("sort"); else next.set("sort", value);
    if (routeSort) navigate(value === "default" ? "/shop" : `/shop?${next.toString()}`);
    else setParams(next);
  };

  return (
    <main className="page-container">
      <div className="breadcrumb"><Link to="/">{t("home")}</Link> / <span>{pageTitle}</span></div>
      <div className="shop-title">
        <div>
          <span className="eyebrow">{t("discover")}</span>
          <h1>{pageTitle === t("shop") ? <>{t("exploreTech")}</> : pageTitle}</h1>
          <p>{t("findTech")}</p>
        </div>
        <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={18} /> {t("filters")}</button>
      </div>

      <div className="shop-layout">
        <aside className={`shop-sidebar ${showFilters ? "sidebar-open" : ""}`}>
          <div className="sidebar-heading"><h3>{t("filters")}</h3><button onClick={() => setShowFilters(false)}><X /></button></div>
          <div className="filter-group">
            <h4>{t("categories")}</h4>
            <button className={category === "all" ? "filter-active" : ""} onClick={() => selectCategory("all")}>{t("allProducts")}</button>
            {categories.map((item) => <button key={item.id} className={category === item.id ? "filter-active" : ""} onClick={() => selectCategory(item.id)}>{t(`cat_${item.id}`)}</button>)}
          </div>
          <div className="filter-group">
            <h4>{t("maxPrice")}</h4>
            <input type="range" min="0" max="2000" step="50" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
            <div className="price-range-label"><span>{formatPrice(0, language)}</span><strong>{formatPrice(maxPrice, language)}</strong></div>
          </div>
          <button className="clear-filters" onClick={() => { setMaxPrice(2000); navigate("/shop"); }}>{t("clearFilters")}</button>
        </aside>

        <section className="shop-results">
          <div className="shop-toolbar">
            <span>{filteredProducts.length} {t("productsFound")}</span>
            <select value={sort} onChange={(e) => changeSort(e.target.value)}>
              <option value="default">{t("defaultSort")}</option>
              <option value="new">{t("newArrivals")}</option>
              <option value="popular">{t("mostPopular")}</option>
              <option value="discount">{t("biggestDiscounts")}</option>
              <option value="price-low">{t("lowToHigh")}</option>
              <option value="price-high">{t("highToLow")}</option>
            </select>
          </div>
          {filteredProducts.length ? <div className="products-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : (
            <div className="empty-state"><h2>{t("noProducts")}</h2><p>{t("changeFilters")}</p><button className="primary-button" onClick={() => { setMaxPrice(2000); navigate("/shop"); }}>{t("showAll")}</button></div>
          )}
        </section>
      </div>
    </main>
  );
}
