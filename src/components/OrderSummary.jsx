import { useCart } from '../context/CartContext';
import { money } from '../utils/formatters';
import styles from './Shop.module.css';
export default function OrderSummary() {
  const { totals } = useCart();
  return <section className={styles.summary} aria-label="Расчёт стоимости">
    <h2>Сумма заказа</h2>
    <dl><div><dt>Подытог</dt><dd>{money(totals.subtotal)}</dd></div>
      <div><dt>Скидка {totals.discount > 0 ? '10%' : '0%'}</dt><dd>−{money(totals.discount)}</dd></div>
      <div><dt>НДС (20%)</dt><dd>{money(totals.vat)}</dd></div>
      <div className={styles.total}><dt>Итого</dt><dd>{money(totals.total)}</dd></div></dl>
    <p className={styles.meta}>Учебный расчёт: цены каталога указаны без НДС; налог начисляется на сумму после скидки.</p>
  </section>;
}
