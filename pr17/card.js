// основні дії з кошиком
const cartWrapper = document.querySelector('.cart-wrapper');

window.addEventListener('click', function(event) {
  const action = event.target.dataset.action;

  // кнопки «+» та «−» біля товару або в кошику
  if (action === 'plus' || action === 'minus') {
    const counter = event.target.closest('.counter').querySelector('[data-counter]');
    const amount = parseInt(counter.innerText);

    if (action === 'plus') {
      counter.innerText = amount + 1;
    } else if (amount > 1) {
      counter.innerText = amount - 1;
    } else if (event.target.closest('.cart-wrapper')) {
      // у кошику був один товар, тому видаляємо його
      event.target.closest('.cart-item').remove();
    }
  }

  // кнопка «У кошик»
  if (event.target.hasAttribute('data-cart')) {
    addToCart(event.target.closest('.card'));
  }
});

// додає товар з картки у кошик
function addToCart(card) {
  const cardCounter = card.querySelector('[data-counter]');

  // збираємо дані про товар
  const productInfo = {
    id: card.dataset.id,
    imgSrc: card.querySelector('.product-img').getAttribute('src'),
    title: card.querySelector('.item-title').innerText,
    info: card.querySelector('.item-info').innerText,
    price: card.querySelector('.price_currency').innerText,
    counter: cardCounter.innerText
  };

  // перевіряємо, чи є вже такий товар у кошику
  const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

  if (itemInCart) {
    // товар є, тому лише збільшуємо кількість
    const counter = itemInCart.querySelector('[data-counter]');
    counter.innerText = parseInt(counter.innerText) + parseInt(productInfo.counter);
  } else {
    // товару немає, тому додаємо новий блок
    const cartItemHTML = `
      <div class="cart-item" data-id="${productInfo.id}">
        <img src="${productInfo.imgSrc}" alt="${productInfo.title}">
        <div>
          <h4>${productInfo.title}</h4>
          <p class="item-info">${productInfo.info}</p>
          <div class="counter">
            <button type="button" data-action="minus" aria-label="Зменшити кількість">−</button>
            <span data-counter>${productInfo.counter}</span>
            <button type="button" data-action="plus" aria-label="Збільшити кількість">+</button>
          </div>
          <div class="price"><span class="price_currency">${productInfo.price}</span> грн</div>
        </div>
      </div>`;
    cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
  }

  cardCounter.innerText = 1; // повертаємо лічильник у картці до 1
}
