import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { getProduct } from '../api/client';
import { useCart } from '../context/CartContext';
import { money } from '../utils/formatters';
import ProductImage from '../components/ProductImage';
import StatusView from '../components/StatusView';
import styles from '../components/Shop.module.css';

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addProduct, cart } = useCart();
  const [request, setRequest] = useState({ status: 'idle', product: null, error: '', id: '' });
  const [retry, setRetry] = useState(0);
  const from = location.state?.from;
  useEffect(() => {
    const controller = new AbortController();
    setRequest({ status: 'loading', product: null, error: '', id });
    getProduct(id, { signal: controller.signal }).then(product => {
      if (!controller.signal.aborted) setRequest({ status: 'success', product, error: '', id });
    }).catch(error => {
      if (!controller.signal.aborted && error.name !== 'AbortError') setRequest({ status: 'error', product: null, error: error.message, id });
    });
    return () => controller.abort();
  }, [id, retry]);

  const { product, error } = request;
  const status = request.id === id ? request.status : 'loading';
  const quantity = cart.find(item => item.productId === product?.id)?.quantity ?? 0;
  return <>
    <button className="secondary" onClick={() => navigate(typeof from === 'string' && from.startsWith('/?') ? from : '/')}>← Назад в каталог</button>
    {status !== 'success' ? <StatusView status={status} message={error} onRetry={() => setRetry(value => value + 1)} /> :
      !product ? <section className={styles.status}><h1>Товар не найден</h1><Link to="/">Вернуться в каталог</Link></section> :
      <article className={styles.details}>
        <ProductImage src={product.image} alt={product.title} />
        <div><p className={styles.meta}>{product.category} · ★ {product.rating}</p><h1>{product.title}</h1>
          <p>{product.description}</p><p className={styles.price}>{money(product.price)}</p>
          <p className={product.inStock ? styles.available : styles.unavailable}>{product.inStock ? 'В наличии' : 'Нет в наличии'}</p>
          <button className="button" disabled={!product.inStock} onClick={() => addProduct(product)}>{quantity ? `Добавить ещё (${quantity})` : 'В корзину'}</button>
        </div>
      </article>}
  </>;
}
