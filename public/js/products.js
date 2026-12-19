import { api } from "./api.js";
import { escapeHtml, formatPrice, initCommonUi, showMessage } from "./common.js";

const searchBox = document.getElementById('searchBox');
const categoryFilter = document.getElementById('categoryFilter');
const productTable = document.getElementById('productTable');

async function loadCategories() {
  const categories = await api('/categories');
  categories.forEach(c => {
    categoryFilter.innerHTML += `<option value="${c.id}">${escapeHtml(c.name)}</option>`;
  });
}

async function loadProducts() {
  try {
    const params = new URLSearchParams();
    if (searchBox.value.trim()) params.append('search', searchBox.value.trim());
    if (categoryFilter.value) params.append('category_id', categoryFilter.value);

    const products = await api('/products?' + params.toString());

    if (products.length === 0) {
      productTable.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No products found</td></tr>';
      return;
    }

    productTable.innerHTML = products.map(p => `
      <tr>
        <td><a href="product-detail.html?id=${p.id}">${escapeHtml(p.name)}</a></td>
        <td>${escapeHtml(p.category_name)}</td>
        <td>${formatPrice(p.price)}</td>
        <td class="${p.stock <= 5 ? 'low-stock' : ''}">${p.stock}</td>
        <td>
          <a href="product-form.html?id=${p.id}" class="btn btn-sm btn-outline-secondary">Edit</a>
          <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${p.id}">Delete</button>
        </td>
      </tr>`).join('');
  } catch (error) {
    showMessage('danger', error.message);
  }
}

async function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  try {
    const result = await api('/products/' + id, 'DELETE');
    showMessage('success', result.message);
    loadProducts();
  } catch (error) {
    showMessage('danger', error.message);
  }
}

searchBox.addEventListener('input', loadProducts);
categoryFilter.addEventListener('change', loadProducts);
productTable.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="delete"]');
  if (button) deleteProduct(button.dataset.id);
});

initCommonUi();
loadCategories().then(loadProducts).catch(error => showMessage('danger', error.message));
