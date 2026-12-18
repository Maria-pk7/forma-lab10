import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { money } from '../utils/formatters';
import ProductImage from '../components/ProductImage';
import OrderSummary from '../components/OrderSummary';
import styles from '../components/Shop.module.css';

export default function CartPage() {
  const { cart, changeQuantity, removeProduct, clearCart } = useCart();
  return <>
    <h1>Корзина</h1>
    {cart.length === 0 ? <section className={styles.status}><h2>Корзина пуста</h2><Link className="button" to="/">Перейти в каталог</Link></section> :
      <div className={styles.cartGrid}>
        <section className={styles.cartItems} aria-label="Товары в корзине">
          {cart.map(item => <article key={item.productId} className={styles.cartItem}>
            <ProductImage src={item.image} alt={item.title} />
            <div className={styles.cartInfo}>
              <h2><Link to={`/product/${item.productId}`}>{item.title}</Link></h2>
              <p>{money(item.price)} за шт.</p>
              <div className={styles.quantity}>
                <button className="secondary" onClick={() => changeQuantity(item.productId, -1)} aria-label={`Уменьшить количество: ${item.title}`}>−</button>
                <span aria-live="polite">{item.quantity}</span>
                <button className="secondary" onClick={() => changeQuantity(item.productId, 1)} aria-label={`Увеличить количество: ${item.title}`}>+</button>
              </div>
            </div>
            <div className={styles.cartRight}><strong>{money(item.price * item.quantity)}</strong>
              <button className="textButton" onClick={() => removeProduct(item.productId)}>Удалить</button>
            </div>
          </article>)}
          <button className="secondary" onClick={clearCart}>Очистить корзину</button>
        </section>
        <div><OrderSummary /><Link className="button full" to="/checkout">Оформить заказ</Link></div>
      </div>}
  </>;
}
