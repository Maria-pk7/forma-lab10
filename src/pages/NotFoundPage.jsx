import { Link } from 'react-router-dom';
import styles from '../components/Shop.module.css';
export default function NotFoundPage() {
  return <section className={styles.status}><h1>404 — страница не найдена</h1><p>Проверьте адрес или вернитесь к каталогу.</p><Link className="button" to="/">На главную</Link></section>;
}
