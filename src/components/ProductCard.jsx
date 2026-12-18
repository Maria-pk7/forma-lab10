import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { money } from '../utils/formatters';
import ProductImage from './ProductImage';
import styles from './Shop.module.css';
export default function ProductCard({ product, returnTo }) {
  const { addProduct, cart } = useCart();
  const quantity = cart.find(item => item.productId === product.id)?.quantity ?? 0;
  return <article className={styles.card}>
    <Link to={`/product/${product.id}`} state={{ from: returnTo }}>
      <ProductImage src={product.image} alt={product.title} />
    </Link>
    <div className={styles.cardBody}>
      <div className={styles.meta}><span>{product.category}</span><span>★ {product.rating}</span></div>
      <h2><Link to={`/product/${product.id}`} state={{ from: returnTo }}>{product.title}</Link></h2>
      <p className={styles.price}>{money(product.price)}</p>
      <p className={product.inStock ? styles.available : styles.unavailable}>{product.inStock ? 'В наличии' : 'Нет в наличии'}</p>
      <button className="button" disabled={!product.inStock} onClick={() => addProduct(product)}>{quantity ? `Добавить ещё (${quantity} в корзине)` : 'В корзину'}</button>
    </div>
  </article>;
}
