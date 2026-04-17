const productForm = document.querySelector("#product-form");
const nameInput = document.querySelector("#product-name");
const priceInput = document.querySelector("#product-price");
const categorySelect = document.querySelector("#product-category");
const searchInput = document.querySelector("#search-input");
const catalog = document.querySelector("#catalog");
const catalogCount = document.querySelector("#catalog-count");

const products = [
  { id: crypto.randomUUID(), name: "Беспроводные наушники", price: 15990, category: "Электроника" },
  { id: crypto.randomUUID(), name: "Спортивная бутылка", price: 3490, category: "Спорт" },
  { id: crypto.randomUUID(), name: "Настольная лампа", price: 8990, category: "Дом" }
];

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "KZT",
    maximumFractionDigits: 2
  }).format(value);
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm)
  );

  catalogCount.textContent = `Показано: ${filteredProducts.length} из ${products.length}`;

  if (filteredProducts.length === 0) {
    catalog.innerHTML = `
      <article class="catalog-empty">
        <h3>Ничего не найдено</h3>
        <p>Попробуйте изменить поисковый запрос или добавьте новый товар через форму выше.</p>
      </article>
    `;
    return;
  }

  catalog.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-card__top">
            <div>
              <p class="product-card__category">${product.category}</p>
              <h3 class="product-card__name">${product.name}</h3>
            </div>
            <p class="product-card__price">${formatPrice(product.price)}</p>
          </div>
          <button
            class="button button--danger"
            type="button"
            data-id="${product.id}"
          >
            Удалить
          </button>
        </article>
      `
    )
    .join("");
}

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newProduct = {
    id: crypto.randomUUID(),
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    category: categorySelect.value
  };

  if (!newProduct.name || !newProduct.category || Number.isNaN(newProduct.price)) {
    return;
  }

  if (newProduct.price < 0) {
    return;
  }

  products.unshift(newProduct);
  productForm.reset();
  nameInput.focus();
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

catalog.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-id]");

  if (!deleteButton) {
    return;
  }

  const productIndex = products.findIndex((product) => product.id === deleteButton.dataset.id);

  if (productIndex === -1) {
    return;
  }

  products.splice(productIndex, 1);
  renderProducts();
});

renderProducts();
