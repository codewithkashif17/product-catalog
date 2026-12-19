const { createError } = require("./errorHandler");

function isEmpty(value) {
  return value === undefined || value === null || String(value).trim() === "";
}

// Checks that :id in the URL is a positive number
function validateId(req, res, next, id) {
  if (!Number.isInteger(Number(id)) || Number(id) < 1) {
    throw createError(400, "Id must be a positive number");
  }
  next();
}

function validateCategory(req, res, next) {
  if (isEmpty(req.body.name)) throw createError(400, "Name is required");
  next();
}

function validateSupplier(req, res, next) {
  const { name, email } = req.body;
  if (isEmpty(name)) throw createError(400, "Name is required");
  if (!isEmpty(email) && !/^\S+@\S+\.\S+$/.test(email))
    throw createError(400, "Email is not valid");
  next();
}

function validateProduct(req, res, next) {
  const { name, price, stock, category_id } = req.body;
  if (isEmpty(name)) throw createError(400, "Name is required");
  if (isEmpty(price) || isNaN(price) || Number(price) < 0)
    throw createError(400, "Price must be 0 or more");
  if (isEmpty(stock) || !Number.isInteger(Number(stock)) || Number(stock) < 0)
    throw createError(400, "Stock must be a whole number, 0 or more");
  if (isEmpty(category_id)) throw createError(400, "Category is required");
  next();
}

module.exports = {
  validateId,
  validateCategory,
  validateSupplier,
  validateProduct,
};
