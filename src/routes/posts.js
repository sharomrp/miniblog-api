const express = require('express');
const { pool } = require('../db');

const router = express.Router();

// GET /posts - Listar publicaciones (con filtro opcional ?author_id= o ?published=true/false)
router.get('/', async (req, res, next) => {
  try {
    const { author_id, published } = req.query;
    const conditions = [];
    const values = [];

    if (author_id !== undefined) {
      values.push(author_id);
      conditions.push(`p.author_id = $${values.length}`);
    }

    if (published !== undefined) {
      values.push(published === 'true');
      conditions.push(`p.published = $${values.length}`);
    }

    let query = `
      SELECT p.id, p.author_id, a.name AS author_name, p.title, p.content, p.published, p.created_at
      FROM posts p
      JOIN authors a ON a.id = p.author_id
    `;

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    query += ' ORDER BY p.id DESC';

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// GET /posts/:id - Obtener una publicación por ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT p.id, p.author_id, a.name AS author_name, p.title, p.content, p.published, p.created_at
       FROM posts p
       JOIN authors a ON a.id = p.author_id
       WHERE p.id = $1`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// POST /posts - Crear una publicación
router.post('/', async (req, res, next) => {
  try {
    const { author_id, title, content, published } = req.body;
    if (!author_id || !title || !content) {
      return res
        .status(400)
        .json({ error: 'author_id, title y content son obligatorios' });
    }

    const result = await pool.query(
      `INSERT INTO posts (author_id, title, content, published)
       VALUES ($1, $2, $3, $4)
       RETURNING id, author_id, title, content, published, created_at`,
      [author_id, title, content, Boolean(published)]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ error: 'El author_id indicado no existe' });
    }
    next(err);
  }
});

// PUT /posts/:id - Actualizar una publicación
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;

    const result = await pool.query(
      `UPDATE posts
       SET title = COALESCE($1, title),
           content = COALESCE($2, content),
           published = COALESCE($3, published)
       WHERE id = $4
       RETURNING id, author_id, title, content, published, created_at`,
      [title ?? null, content ?? null, published ?? null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /posts/:id - Eliminar una publicación
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM posts WHERE id = $1 RETURNING id',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
