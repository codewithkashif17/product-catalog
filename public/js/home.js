import { api } from "./api.js";
import { escapeHtml, formatPrice, initCommonUi, showMessage } from "./common.js";

const LATEST_COUNT = 6;

async function loadLatestProducts() {
  try {
    const products = await api("/products");
    const latest = products.slice(0, LATEST_COUNT);
    const box = document.getElementById("latestProducts");

    if (latest.length === 0) {
      box.innerHTML = '<p class="text-muted">No products yet.</p>';
      return;
    }

    box.innerHTML = latest.map(p => `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100">
          <div class="card-body">
            <span class="badge bg-primary mb-2">${escapeHtml(p.category_name)}</span>
            <h5 class="card-title">${escapeHtml(p.name)}</h5>
            <p class="card-text fw-semibold">${formatPrice(p.price)}</p>
            <a href="product-detail.html?id=${p.id}" class="btn btn-outline-primary btn-sm">View details</a>
          </div>
        </div>
      </div>`).join('');
  } catch (error) {
    showMessage("danger", error.message);
  }
}

initCommonUi();
loadLatestProducts();
