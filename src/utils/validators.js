export const COMMENT_LIMIT = 200;

export function validateRange(min, max) {
  if ((min !== '' && (!Number.isFinite(Number(min)) || Number(min) < 0)) ||
      (max !== '' && (!Number.isFinite(Number(max)) || Number(max) < 0))) {
    return 'Цена должна быть неотрицательным числом.';
  }
  if (min !== '' && max !== '' && Number(min) > Number(max)) {
    return 'Цена «от» не может превышать цену «до».';
  }
  return '';
}

export function validateOrder(values) {
  const errors = {};
  if (values.fullName.trim().split(/\s+/).filter(Boolean).length < 2)
    errors.fullName = 'Введите имя и фамилию.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Введите корректный email.';
  if (!/^\+?[\d\s()-]+$/.test(values.phone.trim()) || !/^\d{10,15}$/.test(values.phone.replace(/\D/g, '')))
    errors.phone = 'Введите телефон (10–15 цифр).';
  if (values.address.trim().length < 5)
    errors.address = 'Укажите адрес (не менее 5 символов).';
  if (!['courier', 'pickup'].includes(values.deliveryType))
    errors.deliveryType = 'Выберите способ получения.';
  if (values.comment.length > COMMENT_LIMIT)
    errors.comment = 'Комментарий не должен превышать 200 символов.';
  return errors;
}
