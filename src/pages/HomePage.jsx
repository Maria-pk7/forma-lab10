import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { searchProducts } from '../api/client';
import { useDebounce } from '../hooks/useDebounce';
import { validateRange } from '../utils/validators';
import FilterBar from '../components/FilterBar';
import ProductCard from '../components/ProductCard';
import StatusView from '../components/StatusView';
import styles from '../components/Shop.module.css';

export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const filters = { query: params.get('q') ?? '', category: params.get('category') ?? '', min: params.get('min') ?? '', max: params.get('max') ?? '', inStock: params.get('stock') === '1' };
  const latestParams = useRef(params);
  useEffect(() => { latestParams.current = params; }, [params]);
  const query = filters.query.trim();
  const debounced = useDebounce(query, 300);
  const [request, setRequest] = useState({ status: 'idle', data: [], error: '', query: '' });
  const [retry, setRetry] = useState(0);

  function changeFilters(key, value) {
    const names = { query: 'q', category: 'category', min: 'min', max: 'max', inStock: 'stock' };
    const next = new URLSearchParams(latestParams.current);
    const normalized = key === 'inStock' ? (value ? '1' : '') : value;
    if (normalized === '') next.delete(names[key]);
    else next.set(names[key], normalized);
    latestParams.current = next;
    setParams(next, { replace: true });
  }
  function resetFilters() {
    const next = new URLSearchParams();
    latestParams.current = next;
    setParams(next, { replace: true });
  }

  useEffect(() => {
    if (query !== debounced) return;
    const controller = new AbortController();
    setRequest({ status: 'loading', data: [], error: '', query });
    searchProducts(debounced, { signal: controller.signal }).then(data => {
      if (!controller.signal.aborted) setRequest({ status: 'success', data, error: '', query });
    }).catch(error => {
      if (!controller.signal.aborted && error.name !== 'AbortError') setRequest({ status: 'error', data: [], error: error.message, query });
    });
    return () => controller.abort();
  }, [query, debounced, retry]);

  const { category, min, max, inStock } = filters;
  const rangeError = validateRange(min, max);
  const visible = useMemo(() => rangeError ? [] : request.data.filter(product =>
    (!category || product.category === category) &&
    (min === '' || product.price >= Number(min)) &&
    (max === '' || product.price <= Number(max)) &&
    (!inStock || product.inStock)
  ), [request.data, category, min, max, inStock, rangeError]);
  const status = query !== debounced || request.query !== query ? 'loading' : request.status;
  return <>
    <section className={styles.intro}>
      <h1>Предметы для уютного дома</h1>
      <p>Каталог посуды, декора, текстиля и аксессуаров для хранения.</p>
    </section>
    <FilterBar filters={filters} onChange={changeFilters} onReset={resetFilters} rangeError={rangeError} />
    {status !== 'success' ? <StatusView status={status} message={request.error} onRetry={() => setRetry(value => value + 1)} /> :
      rangeError ? <StatusView status="empty" message="Исправьте диапазон цен." /> :
      visible.length === 0 ? <StatusView status="empty" message="По выбранным условиям товары не найдены." /> :
      <section aria-label="Товары">
        <p role="status" className={styles.meta}>Найдено: {visible.length}</p>
        <div className={styles.cards}>{visible.map(product => <ProductCard key={product.id} product={product} returnTo={location.pathname + location.search} />)}</div>
      </section>}
  </>;
}
