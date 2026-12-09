
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useLanguage } from "../../context/LanguageContext";
import { formatPrice } from "../../utils/formatPrice";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { t, language } = useLanguage();

  return (
    <article className="product-card">

      {/* Product Image */}
      <div className="product-image-wrap">
        <Link
          to={`/product/${product.id}`}
          className="product-image-link"
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>

        {product.badge && (
          <span
            className={`product-badge ${
              product.badge.includes("%")
                ? "badge-sale"
                : "badge-new"
            }`}
          >
            {product.badge}
          </span>
        )}

      </div>

      {/* Product Information */}
      <div className="product-info">

        {/* Product Name */}
        <Link
          to={`/product/${product.id}`}
          className="product-name"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="product-rating">
          <span className="stars">
            {"★".repeat(Math.max(0, Math.min(5, Math.floor(product.rating || 0))))}
            {"☆".repeat(5 - Math.max(0, Math.min(5, Math.floor(product.rating || 0))))}
          </span>

          <span className="rating-value">
            {product.rating}
          </span>

          <small>
            ({(product.reviews || 0).toLocaleString()})
          </small>
        </div>

        {/* Prices */}
        <div className="product-prices">
          <strong>
            {formatPrice(product.price, language)}
          </strong>

          {product.oldPrice > product.price && (
            <del>
              {formatPrice(product.oldPrice, language)}
            </del>
          )}
        </div>

        {/* Add to Cart */}
        <button
          className="add-cart-button"
          onClick={() => addToCart(product)}
          disabled={product.stock <= 0}
          type="button"
        >
          <ShoppingCart size={16} />

          {product.stock > 0
            ? t("addToCart")
            : t("outOfStock")}
        </button>

      </div>
    </article>
  );
}
