export function calculateTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountRate = subtotal >= 5000 ? 0.1 : 0;
  const discount = Math.round(subtotal * discountRate * 100) / 100;
  const taxable = subtotal - discount;
  const vat = Math.round(taxable * 0.2 * 100) / 100;
  return { subtotal, discount, vat, total: taxable + vat };
}
