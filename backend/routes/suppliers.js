const express = require("express");
const db = require("../config/db");
const { createError } = require("../middleware/errorHandler");
const { validateId, validateSupplier } = require("../middleware/validate");

const router = express.Router();
router.param("id", validateId);

// GET all suppliers
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM suppliers ORDER BY name");
  res.status(200).json(result.rows);
});

// GET one supplier
router.get("/:id", async (req, res) => {
  const result = await db.query("SELECT * FROM suppliers WHERE id = $1", [
    req.params.id,
  ]);
  if (result.rows.length === 0) throw createError(404, "Supplier not found");
  res.status(200).json(result.rows[0]);
});

// POST add a supplier
router.post("/", validateSupplier, async (req, res) => {
  const { name, email, phone } = req.body;
  const result = await db.query(
    "INSERT INTO suppliers (name, email, phone) VALUES ($1, $2, $3) RETURNING id",
    [name.trim(), email || null, phone || null],
  );
  res.status(201).json({ id: result.rows[0].id, message: "Supplier added" });
});

// PUT update a supplier
router.put("/:id", validateSupplier, async (req, res) => {
  const { name, email, phone } = req.body;
  const result = await db.query(
    "UPDATE suppliers SET name = $1, email = $2, phone = $3 WHERE id = $4",
    [name.trim(), email || null, phone || null, req.params.id],
  );
  if (result.rowCount === 0) throw createError(404, "Supplier not found");
  res.status(200).json({ message: "Supplier updated" });
});

// DELETE a supplier
router.delete("/:id", async (req, res) => {
  const result = await db.query("DELETE FROM suppliers WHERE id = $1", [
    req.params.id,
  ]);
  if (result.rowCount === 0) throw createError(404, "Supplier not found");
  res.status(200).json({ message: "Supplier deleted" });
});

module.exports = router;
