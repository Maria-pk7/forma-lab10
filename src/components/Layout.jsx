import { NavLink, Link, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { money } from '../utils/formatters';
import styles from './Layout.module.css';

export default function Layout() {
  const { count, totals } = useCart();
  const navClass = ({ isActive }) => isActive ? styles.active : '';
  return <div className={styles.layout}>
    <header className={styles.header}>
      <Link to="/" className={styles.brand}>FORMA<span>Предметы для дома</span></Link>
      <nav aria-label="Основная навигация">
        <NavLink to="/" end className={navClass}>Каталог</NavLink>
        <NavLink to="/cart" className={navClass}>Корзина ({count})</NavLink>
        <NavLink to="/checkout" className={navClass}>Оформление</NavLink>
      </nav>
    </header>
    <aside className={styles.sidebar}>
      <h2>Ваша корзина</h2>
      <p>{count} шт. · {money(totals.total)}</p>
      <Link to="/cart">Перейти в корзину →</Link>
      <hr />
      <p className={styles.note}>Скидка 10% при подытоге от 5 000 ₽. НДС 20% начисляется после скидки.</p>
    </aside>
    <main className={styles.main}><Outlet /></main>
    <footer className={styles.footer}><span>FORMA</span><span>Учебный магазин · Лабораторная №10</span></footer>
  </div>;
}
