// показує або приховує блоки кошика залежно від кількості товарів
function toggleCartStatus() {
  const cartWrapper = document.querySelector('.cart-wrapper');
  const cartEmptyBadge = document.querySelector('[data-cart-empty]');
  const cartOrder = document.querySelector('[data-cart-order]');

  if (cartWrapper.children.length > 0) {
    // товари є: ховаємо «Кошик порожній», показуємо оформлення замовлення
    cartEmptyBadge.classList.add('none');
    cartOrder.classList.remove('none');
  } else {
    // товарів немає: робимо навпаки
    cartEmptyBadge.classList.remove('none');
    cartOrder.classList.add('none');
  }
}
