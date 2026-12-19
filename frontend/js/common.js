const pages = [
  { file: "index.html", label: "Home" },
  { file: "products.html", label: "Products" },
  { file: "manage.html", label: "Categories & Suppliers" },
  { file: "dashboard.html", label: "Dashboard" },
];

// Builds the same navbar on every page
function showNavbar() {
  const current = location.pathname.split("/").pop() || "index.html";
  const links = pages
    .map(
      (p) =>
        `<li class="nav-item"><a class="nav-link ${p.file === current ? "active" : ""}" href="${p.file}">${p.label}</a></li>`,
    )
    .join("");

  document.getElementById("navbar").innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand" href="index.html">Product Catalog</a>
        <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
          <ul class="navbar-nav ms-auto">${links}</ul>
        </div>
      </div>
    </nav>`;
}

// Shows a green (success) or red (danger) message in the #message box
export function showMessage(type, text) {
  const box = document.getElementById("message");
  box.innerHTML = `<div class="alert alert-${type} alert-dismissible">${escapeHtml(text)}
    <button class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

// Stops user text from being treated as HTML
export function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

export function formatPrice(price) {
  return "Rs. " + Number(price).toLocaleString();
}

export function initCommonUi() {
  showNavbar();
}
