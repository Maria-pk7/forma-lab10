import styles from './Shop.module.css';
export default function StatusView({ status, message, onRetry }) {
  if (status === 'idle') return <p className={styles.status} role="status">Подготовка каталога…</p>;
  if (status === 'loading') return <p className={styles.status} role="status">Загрузка…</p>;
  if (status === 'error') return <div className={styles.status}>
    <p role="alert" className={styles.error}>{message || 'Не удалось загрузить данные.'}</p>
    <button className="button" onClick={onRetry}>Повторить</button>
  </div>;
  if (status === 'empty') return <p className={styles.status}>{message || 'Ничего не найдено.'}</p>;
  return null;
}
