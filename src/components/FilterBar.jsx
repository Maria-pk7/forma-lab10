import { categories } from '../api/client';
import styles from './Shop.module.css';

export default function FilterBar({ filters, onChange, onReset, rangeError }) {
  const change = (key, value) => onChange(key, value);
  return <aside className={styles.filters} aria-label="Фильтры каталога">
    <label className={styles.search}>Поиск по названию
      <input type="search" value={filters.query} onChange={e => change('query', e.target.value)} placeholder="Например, кружка" />
    </label>
    <label className={styles.category}>Категория
      <select value={filters.category} onChange={e => change('category', e.target.value)}>
        <option value="">Все категории</option>
        {categories.map(category => <option key={category}>{category}</option>)}
      </select>
    </label>
    <label>Цена от, ₽
      <input type="number" min="0" value={filters.min} onChange={e => change('min', e.target.value)} aria-invalid={Boolean(rangeError)} aria-describedby={rangeError ? 'range-error' : undefined} />
    </label>
    <label>Цена до, ₽
      <input type="number" min="0" value={filters.max} onChange={e => change('max', e.target.value)} aria-invalid={Boolean(rangeError)} aria-describedby={rangeError ? 'range-error' : undefined} />
    </label>
    <label className={styles.checkbox}><input type="checkbox" checked={filters.inStock} onChange={e => change('inStock', e.target.checked)} /> Только в наличии</label>
    <button type="button" className="secondary" onClick={onReset}>Сбросить</button>
    {rangeError && <p className={styles.error} id="range-error" role="alert">{rangeError}</p>}
  </aside>;
}
