const express = require("express");
const db = require("../config/db");
const { createError } = require("../middleware/errorHandler");
const { validateId, validateProduct } = require("../middleware/validate");

const router = express.Router();
router.param("id", validateId);

// Product with its category and supplier names
const selectProducts = `
  SELECT p.*, c.name AS category_name, s.name AS supplier_name
  FROM products p
  JOIN categories c ON p.category_id = c.id
  LEFT JOIN suppliers s ON p.supplier_id = s.id`;

// GET all products (optional ?search=mouse and ?category_id=1)
router.get("/", async (req, res) => {
  const { search, category_id } = req.query;
  const conditions = [];
  const values = [];

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`p.name ILIKE $${values.length}`);
  }
  if (category_id) {
    values.push(category_id);
    conditions.push(`p.category_id = $${values.length}`);
  }

  const where =
    conditions.length > 0 ? " WHERE " + conditions.join(" AND ") : "";
  const result = await db.query(
    selectProducts + where + " ORDER BY p.id DESC",
    values,
  );
  res.status(200).json(result.rows);
});

// GET one product
router.get("/:id", async (req, res) => {
  const result = await db.query(selectProducts + " WHERE p.id = $1", [
    req.params.id,
  ]);
  if (result.rows.length === 0) throw createError(404, "Product not found");
  res.status(200).json(result.rows[0]);
});

// POST add a product
router.post("/", validateProduct, async (req, res) => {
  const { name, description, price, stock, category_id, supplier_id } =
    req.body;
  const result = await db.query(
    `INSERT INTO products (name, description, price, stock, category_id, supplier_id)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    [
      name.trim(),
      description || null,
      price,
      stock,
      category_id,
      supplier_id || null,
    ],
  );
  res.status(201).json({ id: result.rows[0].id, message: "Product added" });
});

// PUT update a product
router.put("/:id", validateProduct, async (req, res) => {
  const { name, description, price, stock, category_id, supplier_id } =
    req.body;
  const result = await db.query(
    `UPDATE products
     SET name = $1, description = $2, price = $3, stock = $4, category_id = $5, supplier_id = $6
     WHERE id = $7`,
    [
      name.trim(),
      description || null,
      price,
      stock,
      category_id,
      supplier_id || null,
      req.params.id,
    ],
  );
  if (result.rowCount === 0) throw createError(404, "Product not found");
  res.status(200).json({ message: "Product updated" });
});

// DELETE a product
router.delete("/:id", async (req, res) => {
  const result = await db.query("DELETE FROM products WHERE id = $1", [
    req.params.id,
  ]);
  if (result.rowCount === 0) throw createError(404, "Product not found");
  res.status(200).json({ message: "Product deleted" });
});

module.exports = router;
