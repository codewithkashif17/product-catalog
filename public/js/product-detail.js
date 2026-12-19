import { api } from "./api.js";
import { escapeHtml, formatPrice, initCommonUi, showMessage } from "./common.js";

const id = new URLSearchParams(location.search).get('id');

async function loadProduct() {
  try {
    const p = await api('/products/' + id);
    document.getElementById('productDetail').innerHTML = `
      <div class="card shadow-sm">
        <div class="card-body">
          <span class="badge bg-primary">${escapeHtml(p.category_name)}</span>
          <h3 class="mt-2">${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.description) || '<em>No description</em>'}</p>
          <ul class="list-group list-group-flush mb-3">
            <li class="list-group-item"><strong>Price:</strong> ${formatPrice(p.price)}</li>
            <li class="list-group-item"><strong>Stock:</strong> ${p.stock}</li>
            <li class="list-group-item"><strong>Supplier:</strong> ${escapeHtml(p.supplier_name) || 'None'}</li>
            <li class="list-group-item"><strong>Added on:</strong> ${new Date(p.created_at).toLocaleDateString()}</li>
          </ul>
          <a href="product-form.html?id=${p.id}" class="btn btn-primary">Edit</a>
        </div>
      </div>`;
  } catch (error) {
    showMessage('danger', error.message);
  }
}

loadProduct();
initCommonUi();
