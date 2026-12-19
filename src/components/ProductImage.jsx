import styles from './Shop.module.css';
export default function ProductImage({ src, alt, className = '' }) {
  const image = src?.replace(/^\/(mug|vase|candle|blanket|plate|pillow|box)\.svg$/, '/$1.webp');
  return <img className={`${styles.image} ${className}`} src={image || '/placeholder.svg'} alt={alt}
    onError={event => {
      if (!event.currentTarget.src.endsWith('/placeholder.svg')) event.currentTarget.src = '/placeholder.svg';
    }} />;
}
