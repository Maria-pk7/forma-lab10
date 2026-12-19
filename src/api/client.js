const products = [
  { id: 1, title: 'Керамическая кружка Sand', category: 'Посуда', price: 890, inStock: true, rating: 4.8, image: '/mug.webp', description: 'Кружка из матовой керамики тёплого оттенка. Объём 350 мл.' },
  { id: 2, title: 'Ваза Dune', category: 'Декор', price: 1690, inStock: true, rating: 4.9, image: '/vase.webp', description: 'Лаконичная ваза с мягкими геометрическими линиями.' },
  { id: 3, title: 'Свеча Amber', category: 'Декор', price: 1190, inStock: true, rating: 4.7, image: '/candle.webp', description: 'Декоративная свеча с древесным ароматом в стеклянном стакане.' },
  { id: 4, title: 'Плед Cloud', category: 'Текстиль', price: 3490, inStock: true, rating: 4.9, image: '/blanket.webp', description: 'Мягкий плед спокойного оттенка, 130 × 170 см.' },
  { id: 5, title: 'Тарелка Stone', category: 'Посуда', price: 990, inStock: false, rating: 4.6, image: '/plate.webp', description: 'Керамическая тарелка диаметром 24 см с гладким краем.' },
  { id: 6, title: 'Подушка Olive', category: 'Текстиль', price: 2290, inStock: true, rating: 4.8, image: '/pillow.webp', description: 'Декоративная подушка со съёмным чехлом, 45 × 45 см.' },
  { id: 7, title: 'Органайзер Line', category: 'Хранение', price: 1490, inStock: true, rating: 4.5, image: '/box.webp', description: 'Компактный органайзер для рабочего стола.' },
  { id: 8, title: 'Корзина Natural', category: 'Хранение', price: 2790, inStock: false, rating: 4.7, image: '/basket.webp', description: 'Плетёная корзина для хранения небольших вещей.' },
];

function mockRequest(task, signal) {
  return new Promise((resolve, reject) => {
    const abortError = () => new DOMException('Запрос отменён', 'AbortError');
    if (signal?.aborted) { reject(abortError()); return; }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      try { resolve(task()); } catch (error) { reject(error); }
    }, 350);
    function onAbort() { clearTimeout(timer); reject(abortError()); }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export function searchProducts(query = '', { signal } = {}) {
  const normalized = query.trim().toLowerCase();
  console.info('[API] searchProducts:', normalized);
  return mockRequest(() => {
    if (normalized === '!error') throw new Error('Демонстрационная ошибка загрузки каталога.');
    return products.filter(product => product.title.toLowerCase().includes(normalized));
  }, signal);
}

export function getProduct(id, { signal } = {}) {
  return mockRequest(() => products.find(product => String(product.id) === String(id)) ?? null, signal);
}

export const categories = ['Посуда', 'Декор', 'Текстиль', 'Хранение'];
