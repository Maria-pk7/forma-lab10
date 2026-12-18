import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { COMMENT_LIMIT, validateOrder } from '../utils/validators';
import { money } from '../utils/formatters';
import OrderSummary from '../components/OrderSummary';
import styles from '../components/Shop.module.css';

const initial = { fullName: '', email: '', phone: '', address: '', deliveryType: 'courier', comment: '' };
const fields = [
  { name: 'fullName', label: 'Имя и фамилия', autoComplete: 'name' },
  { name: 'email', label: 'Электронная почта', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel' },
  { name: 'address', label: 'Адрес доставки / получения', autoComplete: 'street-address' },
];

export default function CheckoutPage() {
  const { cart, totals, clearCart } = useCart();
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const errors = validateOrder(values);
  const visibleError = name => errors[name] && (submitted || touched[name] || name === 'comment');
  function propsFor(name) {
    return {
      id: name, name, value: values[name],
      onChange: e => setValues(old => ({ ...old, [name]: e.target.value })),
      onBlur: () => setTouched(old => ({ ...old, [name]: true })),
      'aria-invalid': Boolean(visibleError(name)),
      'aria-describedby': [visibleError(name) ? name + '-error' : '', name === 'comment' ? 'comment-counter' : ''].filter(Boolean).join(' ') || undefined,
    };
  }
  function errorFor(name) {
    return visibleError(name) ? <span id={name + '-error'} className={styles.error} role="alert">{errors[name]}</span> : null;
  }
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      document.getElementById(Object.keys(errors)[0])?.focus();
      return;
    }
    if (!cart.length) return;
    setReceipt({ name: values.fullName.trim(), amount: totals.total, number: Date.now().toString().slice(-8) });
    clearCart();
    setValues(initial);
    setTouched({});
    setSubmitted(false);
  }
  if (receipt) return <section className={styles.status} role="status"><h1>Заказ оформлен!</h1>
    <p>{receipt.name}, ваш учебный заказ №{receipt.number} принят.</p><p>Итог: {money(receipt.amount)}</p>
    <p>Это демонстрация — оплата и отправка товаров не производятся.</p><Link className="button" to="/">В каталог</Link>
  </section>;
  if (!cart.length) return <section className={styles.status}><h1>Оформление заказа</h1><p>Добавьте товары в корзину.</p><Link className="button" to="/">В каталог</Link></section>;
  return <>
    <h1>Оформление заказа</h1>
    <div className={styles.cartGrid}>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <h2>Контактные данные</h2>
        {fields.map(field => <label key={field.name} htmlFor={field.name}>{field.label}
          <input type={field.type || 'text'} autoComplete={field.autoComplete} required {...propsFor(field.name)} />
          {errorFor(field.name)}
        </label>)}
        <label htmlFor="deliveryType">Способ получения
          <select {...propsFor('deliveryType')}><option value="courier">Курьер</option><option value="pickup">Самовывоз</option></select>
          {errorFor('deliveryType')}
        </label>
        <label htmlFor="comment">Комментарий к заказу (необязательно)
          <textarea rows="4" {...propsFor('comment')} />
          <span id="comment-counter" className={values.comment.length > COMMENT_LIMIT ? styles.error : styles.meta}>{values.comment.length} / {COMMENT_LIMIT}</span>
          {errorFor('comment')}
        </label>
        <button className="button" type="submit" disabled={values.comment.length > COMMENT_LIMIT}>Подтвердить заказ</button>
        <p className={styles.meta}>Учебная форма. Используйте вымышленные данные. Они не отправляются на сервер.</p>
      </form>
      <OrderSummary />
    </div>
  </>;
}
