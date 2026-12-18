import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { calculateTotals } from '../utils/calculations';

const CartContext = createContext(null);
const STORAGE_KEY = 'forma-cart-v1';

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(data) ? data.filter(item =>
      item && Number.isInteger(item.productId) && typeof item.title === 'string' &&
      Number.isFinite(item.price) && item.price >= 0 &&
      Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch { return []; }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadCart());
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
    catch (error) { console.warn('Не удалось сохранить корзину', error); }
  }, [cart]);

  function addProduct(product) {
    if (!product.inStock) return;
    setCart(previous => {
      const existing = previous.find(item => item.productId === product.id);
      if (existing) return previous.map(item => item.productId === product.id
        ? { ...item, quantity: item.quantity + 1 } : item);
      return [...previous, { productId: product.id, title: product.title, price: product.price, image: product.image, quantity: 1 }];
    });
  }

  function changeQuantity(id, delta) {
    setCart(previous => previous.map(item => item.productId === id
      ? { ...item, quantity: item.quantity + delta } : item).filter(item => item.quantity > 0));
  }
  function removeProduct(id) { setCart(previous => previous.filter(item => item.productId !== id)); }
  function clearCart() { setCart([]); }

  const totals = useMemo(() => calculateTotals(cart), [cart]);
  const count = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  return <CartContext.Provider value={{ cart, addProduct, changeQuantity, removeProduct, clearCart, totals, count }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart должен использоваться внутри CartProvider');
  return context;
}
