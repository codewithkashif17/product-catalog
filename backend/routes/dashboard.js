const express = require("express");
const db = require("../config/db");

const router = express.Router();

const LOW_STOCK_LIMIT = 5;

// GET dashboard numbers
router.get("/", async (req, res) => {
  const totals = await db.query(`
    SELECT
      (SELECT COUNT(*) FROM products)::int AS total_products,
      (SELECT COUNT(*) FROM categories)::int AS total_categories,
      (SELECT COUNT(*) FROM suppliers)::int AS total_suppliers,
      (SELECT COALESCE(SUM(price * stock), 0) FROM products)::float AS stock_value`);

  const lowStock = await db.query(
    "SELECT id, name, stock FROM products WHERE stock <= $1 ORDER BY stock",
    [LOW_STOCK_LIMIT],
  );

  const perCategory = await db.query(`
    SELECT c.name, COUNT(p.id)::int AS product_count
    FROM categories c LEFT JOIN products p ON p.category_id = c.id
    GROUP BY c.id ORDER BY c.name`);

  res.status(200).json({
    ...totals.rows[0],
    lowStock: lowStock.rows,
    perCategory: perCategory.rows,
  });
});

module.exports = router;
