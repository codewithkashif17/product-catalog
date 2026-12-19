const express = require("express");
const db = require("../config/db");
const { createError } = require("../middleware/errorHandler");
const { validateId, validateCategory } = require("../middleware/validate");

const router = express.Router();
router.param("id", validateId);

// GET all categories
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM categories ORDER BY name");
  res.status(200).json(result.rows);
});

// GET one category
router.get("/:id", async (req, res) => {
  const result = await db.query("SELECT * FROM categories WHERE id = $1", [
    req.params.id,
  ]);
  if (result.rows.length === 0) throw createError(404, "Category not found");
  res.status(200).json(result.rows[0]);
});

// POST add a category
router.post("/", validateCategory, async (req, res) => {
  const { name, description } = req.body;
  const result = await db.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id",
    [name.trim(), description || null],
  );
  res.status(201).json({ id: result.rows[0].id, message: "Category added" });
});

// PUT update a category
router.put("/:id", validateCategory, async (req, res) => {
  const { name, description } = req.body;
  const result = await db.query(
    "UPDATE categories SET name = $1, description = $2 WHERE id = $3",
    [name.trim(), description || null, req.params.id],
  );
  if (result.rowCount === 0) throw createError(404, "Category not found");
  res.status(200).json({ message: "Category updated" });
});

// DELETE a category
router.delete("/:id", async (req, res) => {
  const result = await db.query("DELETE FROM categories WHERE id = $1", [
    req.params.id,
  ]);
  if (result.rowCount === 0) throw createError(404, "Category not found");
  res.status(200).json({ message: "Category deleted" });
});

module.exports = router;
