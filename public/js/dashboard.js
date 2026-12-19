import { api } from "./api.js";
import { escapeHtml, formatPrice, initCommonUi, showMessage } from "./common.js";

function statCard(label, value) {
  return `
    <div class="col-6 col-lg-3">
      <div class="card stat-card text-center">
        <div class="card-body">
          <div class="stat-number">${value}</div>
          <div class="text-muted">${label}</div>
        </div>
      </div>
    </div>`;
}

async function loadDashboard() {
  try {
    const d = await api("/dashboard");

    document.getElementById("statCards").innerHTML =
      statCard("Products", d.total_products) +
      statCard("Categories", d.total_categories) +
      statCard("Suppliers", d.total_suppliers) +
      statCard("Stock Value", formatPrice(d.stock_value));

    document.getElementById("lowStockList").innerHTML =
      d.lowStock.length === 0
        ? '<li class="list-group-item text-muted">All products are well stocked</li>'
        : d.lowStock
            .map(
              (p) => `
          <li class="list-group-item d-flex justify-content-between">
            <a href="product-detail.html?id=${p.id}">${escapeHtml(p.name)}</a>
            <span class="low-stock">${p.stock} left</span>
          </li>`,
            )
            .join("");

    document.getElementById("categoryList").innerHTML = d.perCategory
      .map(
        (c) => `
      <li class="list-group-item d-flex justify-content-between">
        ${escapeHtml(c.name)}<span class="badge bg-primary">${c.product_count}</span>
      </li>`,
      )
      .join("");
  } catch (error) {
    showMessage("danger", error.message);
  }
}

loadDashboard();
initCommonUi();
