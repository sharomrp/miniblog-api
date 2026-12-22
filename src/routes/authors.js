const express = require('express');
const { pool } = require('../db');

const router = express.Router();

// GET /authors - Listar todos los autores
router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, bio, created_at FROM authors ORDER BY id ASC'
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// GET /authors/:id - Obtener un autor por ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT id, name, email, bio, created_at FROM authors WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Autor no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /authors - Crear un autor
router.post('/', async (req, res, next) => {
  try {
    const { name, email, bio } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'name y email son obligatorios' });
    }
    const result = await pool.query(
      `INSERT INTO authors (name, email, bio)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, bio, created_at`,
      [name, email, bio || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    next(err);
  }
});

// PUT /authors/:id - Actualizar un autor
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, bio } = req.body;
    const result = await pool.query(
      `UPDATE authors
       SET name = COALESCE($1, name),
           email = COALESCE($2, email),
           bio = COALESCE($3, bio)
       WHERE id = $4
       RETURNING id, name, email, bio, created_at`,
      [name ?? null, email ?? null, bio ?? null, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Autor no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    next(err);
  }
});

// DELETE /authors/:id - Eliminar un autor
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM authors WHERE id = $1 RETURNING id',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Autor no encontrado' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
