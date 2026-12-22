# MiniBlog API

API REST con Node.js, Express y PostgreSQL para autores (authors) y publicaciones (posts).

## Requisitos
- Node.js 18+
- PostgreSQL local o remoto

## Configuración
1. Instalar dependencias: npm install
2. Comprobar el archivo .env en la raíz con DATABASE_URL (ya creado).
3. Crear la base de datos miniblog_db y aplicar sql/schema.sql.
4. Arrancar el servidor: node src/app.js

## Endpoints
- GET /health
- GET, POST, PUT, DELETE /authors y /authors/:id
- GET, POST, PUT, DELETE /posts y /posts/:id (filtros: ?author_id= y ?published=true|false)
