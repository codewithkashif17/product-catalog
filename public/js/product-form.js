import { api } from "./api.js";
import { escapeHtml, initCommonUi, showMessage } from "./common.js";

const form = document.getElementById('productForm');
const productId = new URLSearchParams(location.search).get('id'); // present when editing
const fields = ['name', 'description', 'price', 'stock', 'category_id', 'supplier_id'];

function fillSelect(selectId, items) {
  const select = document.getElementById(selectId);
  items.forEach(item => {
    select.innerHTML += `<option value="${item.id}">${escapeHtml(item.name)}</option>`;
  });
}

// Returns true when all required fields are filled correctly
function formIsValid() {
  const name = document.getElementById('name');
  const price = document.getElementById('price');
  const stock = document.getElementById('stock');
  const category = document.getElementById('category_id');

  const checks = [
    [name, name.value.trim() !== ''],
    [price, price.value !== '' && Number(price.value) >= 0],
    [stock, stock.value !== '' && Number.isInteger(Number(stock.value)) && Number(stock.value) >= 0],
    [category, category.value !== ''],
  ];

  let allGood = true;
  checks.forEach(([input, ok]) => {
    input.classList.toggle('is-invalid', !ok);
    if (!ok) allGood = false;
  });
  return allGood;
}

async function setupForm() {
  try {
    fillSelect('category_id', await api('/categories'));
    fillSelect('supplier_id', await api('/suppliers'));

    if (productId) {
      document.getElementById('formTitle').textContent = 'Edit Product';
      const product = await api('/products/' + productId);
      fields.forEach(f => { document.getElementById(f).value = product[f] ?? ''; });
    }
  } catch (error) {
    showMessage('danger', error.message);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!formIsValid()) {
    showMessage('danger', 'Please fix the highlighted fields.');
    return;
  }

  const product = {};
  fields.forEach(f => { product[f] = document.getElementById(f).value; });

  try {
    const result = productId
      ? await api('/products/' + productId, 'PUT', product)
      : await api('/products', 'POST', product);

    showMessage('success', result.message + '. Going to the product list...');
    setTimeout(() => { location.href = 'products.html'; }, 1200);
  } catch (error) {
    showMessage('danger', error.message);
  }
});

setupForm();
initCommonUi();
