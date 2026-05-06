const express = require('express');
const router = express.Router();
const pool = require('../db/pool');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

// ── GET /products?category=electronics&subcategory=audio ──────
router.get('/', async (req, res) => {
  const { category, subcategory } = req.query;

  let sql = `
    SELECT
      p.*,
      sc.name  AS subcategory_name,
      sc.slug  AS subcategory_slug,
      c.name   AS category_name,
      c.slug   AS category_slug
    FROM products p
    LEFT JOIN sub_categories sc ON p.subcategory_id = sc.id
    LEFT JOIN categories     c  ON sc.category_id   = c.id
  `;
  const params = [];

  if (category && subcategory) {
    sql += ' WHERE c.slug = ? AND sc.slug = ?';
    params.push(category, subcategory);
  } else if (category) {
    sql += ' WHERE c.slug = ?';
    params.push(category);
  } else if (subcategory) {
    sql += ' WHERE sc.slug = ?';
    params.push(subcategory);
  }

  try {
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /products/:id ─────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, sc.name AS subcategory_name, sc.slug AS subcategory_slug,
              c.name AS category_name, c.slug AS category_slug
       FROM products p
       LEFT JOIN sub_categories sc ON p.subcategory_id = sc.id
       LEFT JOIN categories     c  ON sc.category_id   = c.id
       WHERE p.id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST /products ────────────────────────────────────────────
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  const { name, price, description, image_url, subcategory_id } = req.body;
  if (!name || price == null) return res.status(400).json({ error: 'name and price are required' });
  try {
    const [result] = await pool.query(
      'INSERT INTO products (name, price, description, image_url, subcategory_id) VALUES (?, ?, ?, ?, ?)',
      [name, price, description, image_url, subcategory_id || null]
    );
    res.status(201).json({ id: result.insertId, name, price, description, image_url, subcategory_id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PUT /products/:id ─────────────────────────────────────────
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  const { name, price, description, image_url, subcategory_id } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE products SET name=?, price=?, description=?, image_url=?, subcategory_id=? WHERE id=?',
      [name, price, description, image_url, subcategory_id || null, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: Number(req.params.id), name, price, description, image_url, subcategory_id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE /products/:id ──────────────────────────────────────
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM products WHERE id=?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
