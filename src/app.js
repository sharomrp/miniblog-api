const express = require('express');
const { pool } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const authorsRouter = require('./routes/authors');
app.use('/authors', authorsRouter);

const postsRouter = require('./routes/posts');
app.use('/posts', postsRouter);

// Endpoint de verificación de salud (API + PostgreSQL)
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'error', database: 'disconnected' });
  }
});

// Middleware global de manejo de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor MiniBlog escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;
