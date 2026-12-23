// рахує загальну вартість товарів у кошику
function calcCartPrice1() {
  const cartWrapper = document.querySelector('.cart-wrapper');
  const priceElements = cartWrapper.querySelectorAll('.price_currency');
  const totalPriceEl = document.querySelector('.total-price');

  let priceTotal = 0;

  priceElements.forEach(function(item) {
    // кількість цього товару
    const amountEl = item.closest('.cart-item').querySelector('[data-counter]');
    // додаємо ціну, помножену на кількість
    priceTotal += parseInt(item.innerText) * parseInt(amountEl.innerText);
  });

  // виводимо суму «До сплати»
  totalPriceEl.innerText = priceTotal;
}
