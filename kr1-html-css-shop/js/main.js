const orderDialog = document.querySelector('#order-dialog');

// Открытие модального окна с названием товара
document.querySelectorAll('.product-card__button').forEach((button) => {
  button.addEventListener('click', () => {
    const form = orderDialog.querySelector('.order-form');
    form.elements['selected-product'].value = button.dataset.product;
    form.querySelector('.order-form__success').hidden = true;
    orderDialog.showModal();
  });
});

document.querySelector('.order-dialog__close')?.addEventListener('click', () => orderDialog.close());

// Базовая проверка формы (backend пока не подключён)
document.querySelectorAll('.order-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    Array.from(form.elements)
      .filter((el) => el.willValidate)
      .forEach((el) => el.setAttribute('aria-invalid', String(!el.checkValidity())));
    if (!form.reportValidity()) return;
    form.reset();
    form.querySelector('.order-form__success').hidden = false;
  });
});
