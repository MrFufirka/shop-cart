// відстежуємо натискання на сторінці
window.addEventListener('click', function(event) {
  const action = event.target.dataset.action;

  // перевіряємо, чи натиснули кнопку «+» або «−»
  if (action === 'plus' || action === 'minus') {
    // знаходимо лічильник саме цього товару
    const counter = event.target.closest('.counter').querySelector('[data-counter]');
    const amount = parseInt(counter.innerText);

    if (action === 'plus') {
      counter.innerText = amount + 1; // збільшуємо кількість
    } else if (amount > 1) {
      counter.innerText = amount - 1; // зменшуємо, але не менше ніж до 1
    }
  }
});
