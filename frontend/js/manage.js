import { api } from "./api.js";
import { escapeHtml, initCommonUi, showMessage } from "./common.js";

// ---------- Categories ----------
const categoryForm = document.getElementById('categoryForm');
const categoryId = document.getElementById('categoryId');
const categoryName = document.getElementById('categoryName');
const categoryDescription = document.getElementById('categoryDescription');
const categoryTable = document.getElementById('categoryTable');
const supplierTable = document.getElementById('supplierTable');

async function loadCategories() {
  try {
    const categories = await api('/categories');
    document.getElementById('categoryTable').innerHTML = categories.map(c => `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td>${escapeHtml(c.description)}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-secondary" data-action="edit-category" data-id="${c.id}">Edit</button>
          <button class="btn btn-sm btn-outline-danger" data-action="delete-category" data-id="${c.id}">Delete</button>
        </td>
      </tr>`).join('');
  } catch (error) {
    showMessage('danger', error.message);
  }
}

async function editCategory(id) {
  const category = await api('/categories/' + id);
  categoryId.value = category.id;
  categoryName.value = category.name;
  categoryDescription.value = category.description || '';
  document.getElementById('categorySave').textContent = 'Update';
}

async function deleteCategory(id) {
  if (!confirm('Delete this category?')) return;
  try {
    const result = await api('/categories/' + id, 'DELETE');
    showMessage('success', result.message);
    loadCategories();
  } catch (error) {
    showMessage('danger', error.message);
  }
}

categoryForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const nameOk = categoryName.value.trim() !== '';
  categoryName.classList.toggle('is-invalid', !nameOk);
  if (!nameOk) return;

  const data = { name: categoryName.value, description: categoryDescription.value };
  try {
    const result = categoryId.value
      ? await api('/categories/' + categoryId.value, 'PUT', data)
      : await api('/categories', 'POST', data);

    showMessage('success', result.message);
    categoryForm.reset();
    categoryId.value = '';
    document.getElementById('categorySave').textContent = 'Add';
    loadCategories();
  } catch (error) {
    showMessage('danger', error.message);
  }
});

// ---------- Suppliers ----------
const supplierForm = document.getElementById('supplierForm');
const supplierId = document.getElementById('supplierId');
const supplierName = document.getElementById('supplierName');
const supplierEmail = document.getElementById('supplierEmail');
const supplierPhone = document.getElementById('supplierPhone');

async function loadSuppliers() {
  try {
    const suppliers = await api('/suppliers');
    document.getElementById('supplierTable').innerHTML = suppliers.map(s => `
      <tr>
        <td>${escapeHtml(s.name)}</td>
        <td>${escapeHtml(s.email)}</td>
        <td>${escapeHtml(s.phone)}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-secondary" data-action="edit-supplier" data-id="${s.id}">Edit</button>
          <button class="btn btn-sm btn-outline-danger" data-action="delete-supplier" data-id="${s.id}">Delete</button>
        </td>
      </tr>`).join('');
  } catch (error) {
    showMessage('danger', error.message);
  }
}

async function editSupplier(id) {
  const supplier = await api('/suppliers/' + id);
  supplierId.value = supplier.id;
  supplierName.value = supplier.name;
  supplierEmail.value = supplier.email || '';
  supplierPhone.value = supplier.phone || '';
  document.getElementById('supplierSave').textContent = 'Update';
}

async function deleteSupplier(id) {
  if (!confirm('Delete this supplier?')) return;
  try {
    const result = await api('/suppliers/' + id, 'DELETE');
    showMessage('success', result.message);
    loadSuppliers();
  } catch (error) {
    showMessage('danger', error.message);
  }
}

supplierForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const nameOk = supplierName.value.trim() !== '';
  const emailOk = supplierEmail.value === '' || /^\S+@\S+\.\S+$/.test(supplierEmail.value);
  supplierName.classList.toggle('is-invalid', !nameOk);
  supplierEmail.classList.toggle('is-invalid', !emailOk);
  if (!nameOk || !emailOk) return;

  const data = { name: supplierName.value, email: supplierEmail.value, phone: supplierPhone.value };
  try {
    const result = supplierId.value
      ? await api('/suppliers/' + supplierId.value, 'PUT', data)
      : await api('/suppliers', 'POST', data);

    showMessage('success', result.message);
    supplierForm.reset();
    supplierId.value = '';
    document.getElementById('supplierSave').textContent = 'Add';
    loadSuppliers();
  } catch (error) {
    showMessage('danger', error.message);
  }
});

categoryTable.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  try {
    if (button.dataset.action === 'edit-category') await editCategory(button.dataset.id);
    if (button.dataset.action === 'delete-category') await deleteCategory(button.dataset.id);
  } catch (error) {
    showMessage('danger', error.message);
  }
});

supplierTable.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  try {
    if (button.dataset.action === 'edit-supplier') await editSupplier(button.dataset.id);
    if (button.dataset.action === 'delete-supplier') await deleteSupplier(button.dataset.id);
  } catch (error) {
    showMessage('danger', error.message);
  }
});

initCommonUi();
loadCategories();
loadSuppliers();
