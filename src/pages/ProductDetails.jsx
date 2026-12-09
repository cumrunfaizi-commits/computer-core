import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, Minus, Plus } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/products/ProductCard";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

export default function ProductDetails() {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <div className="empty-state page-container"><h2>{t("productNotFound")}</h2><Link to="/shop" className="primary-button">{t("backToShop")}</Link></div>;

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const handleAdd = () => { for (let i = 0; i < quantity; i++) addToCart(product); };

  return (
    <main className="page-container">
      <div className="breadcrumb"><Link to="/">{t("home")}</Link> / <Link to="/shop">{t("shop")}</Link> / {product.name}</div>
      <section className="product-details-layout">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-info">
          <span className="eyebrow">{product.brand}</span><h1>{product.name}</h1>
          <div className="product-rating detail-rating"><span className="stars">★★★★★</span><span>{product.rating}</span><small>({product.reviews} {t("reviews")})</small></div>
          <div className="detail-price"><strong>{formatPrice(product.price, language)}</strong><del>{formatPrice(product.oldPrice, language)}</del></div>
          <p className="detail-description">{product.description}</p>
          <div className="stock-status"><span></span>{product.stock > 0 ? `${product.stock} ${t("available")}` : t("outOfStock")}</div>
          <div className="quantity-row"><span>{t("quantity")}</span><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease"><Minus size={13} /></button><strong>{quantity}</strong><button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} aria-label="Increase" disabled={quantity >= product.stock}><Plus size={13} /></button></div></div>
          <button className="add-cart-button detail-add-button" onClick={handleAdd} disabled={product.stock <= 0}><ShoppingCart size={19} /> {t("addToCart")}</button>
          <div className="detail-benefits"><div><Truck /> {t("freeShipping")}</div><div><ShieldCheck /> {t("qualityGuaranteed")}</div></div>
        </div>
      </section>
      <section className="content-section"><div className="section-heading"><h2>{t("relatedProducts")}</h2><Link to="/shop" className="view-all">{t("viewAll")} <ArrowLeft size={15} /></Link></div><div className="products-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>
    </main>
  );
}
