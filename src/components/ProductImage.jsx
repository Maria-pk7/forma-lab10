import styles from './Shop.module.css';
export default function ProductImage({ src, alt, className = '' }) {
  return <img className={`${styles.image} ${className}`} src={src || '/placeholder.svg'} alt={alt}
    onError={event => {
      if (!event.currentTarget.src.endsWith('/placeholder.svg')) event.currentTarget.src = '/placeholder.svg';
    }} />;
}
