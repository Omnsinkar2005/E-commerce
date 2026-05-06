const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

// GET /categories — returns [{ id, name, slug, sub_categories: [...] }]
router.get('/', async (req, res) => {
  try {
    const [cats] = await pool.query('SELECT * FROM categories ORDER BY name');
    const [subs] = await pool.query('SELECT * FROM sub_categories ORDER BY name');

    const result = cats.map((c) => ({
      ...c,
      sub_categories: subs.filter((s) => s.category_id === c.id),
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
