import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/products/ProductCard";
import { useLanguage } from "../context/LanguageContext";

export default function Brand() {
  const { brand } = useParams();
  const { t } = useLanguage();
  const decodedBrand = decodeURIComponent(brand || "");
  const knownBrands = { apple: "Apple", samsung: "Samsung", sony: "Sony", anker: "Anker", jbl: "JBL", logitech: "Logitech", dell: "Dell", lenovo: "Lenovo" };
  const brandName = knownBrands[decodedBrand.toLowerCase()] || decodedBrand.replace(/\b\w/g, (letter) => letter.toUpperCase());
  const brandProducts = products.filter((product) => product.brand.toLowerCase() === brandName.toLowerCase());

  return (
    <main className="page-container brand-page">
      <div className="breadcrumb"><Link to="/">{t("home")}</Link> / <span>{brandName}</span></div>
      <div className="shop-title brand-title">
        <div><span className="eyebrow">{t("brandCollection")}</span><h1>{brandName}</h1><p>{t("productsBy")} {brandName}</p></div>
      </div>
      {brandProducts.length ? <div className="products-grid">{brandProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>{t("noBrandProducts")}</h2><Link className="primary-button" to="/shop">{t("backToShop")}</Link></div>}
    </main>
  );
}
