import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../utils/formatPrice";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;
  const currency = (amount) => formatPrice(amount, language);

  if (cart.length === 0) return (
    <main className="page-container empty-cart"><ShoppingBag size={65} /><h1>{t("emptyCart")}</h1><p>{t("emptyCartText")}</p><Link to="/shop" className="primary-button">{t("startShopping")} <ArrowRight size={17} /></Link></main>
  );

  return (
    <main className="page-container">
      <div className="breadcrumb"><Link to="/">{t("home")}</Link> / <span>{t("shoppingCart")}</span></div>
      <div className="cart-heading"><div><span className="eyebrow">{t("selection")}</span><h1>{t("shoppingCart")}</h1></div><button className="clear-cart" onClick={clearCart}><Trash2 size={16} /> {t("clearCart")}</button></div>
      <div className="cart-layout">
        <section className="cart-items">
          {cart.map((item) => <article className="cart-item" key={item.id}>
            <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.name} /></Link>
            <div className="cart-item-info"><span>{item.brand}</span><Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link><strong>{currency(item.price)}</strong>
              <div className="quantity-control cart-quantity-control">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity" disabled={item.quantity <= 1}><Minus size={13} /></button>
                <strong>{item.quantity}</strong>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity" disabled={item.quantity >= item.stock}><Plus size={13} /></button>
              </div>
            </div>
            <div className="cart-item-end"><strong>{currency(item.price * item.quantity)}</strong><button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label={t("remove")}><Trash2 size={17} /></button></div>
          </article>)}
        </section>
        <aside className="cart-summary"><h2>{t("orderSummary")}</h2>
          <div className="summary-row"><span>{t("subtotal")}</span><strong>{currency(subtotal)}</strong></div>
          <div className="summary-row"><span>{t("shipping")}</span><strong>{shipping === 0 ? t("free") : currency(shipping)}</strong></div>
          <div className="summary-row total-row"><span>{t("total")}</span><strong>{currency(total)}</strong></div>
          <p className="shipping-hint">{subtotal >= 100 ? t("freeShippingUnlocked") : `${currency(100 - subtotal)} ${t("spendMore")}`}</p>
          <button className="primary-button checkout-button" onClick={() => navigate("/login")}>{t("checkout")} <ArrowRight size={17} /></button>
          <Link to="/shop" className="continue-shopping">{t("continueShopping")}</Link>
        </aside>
      </div>
    </main>
  );
}
