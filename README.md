# MiniBlog API

API REST construida con **Node.js**, **Express** y **PostgreSQL** para gestionar autores y publicaciones de un blog.

## Stack tecnológico

- **Runtime:** Node.js (CommonJS, runner nativo `node:test`)
- **Framework HTTP:** Express (`^5.3.0`)
- **Base de datos:** PostgreSQL (`pg` `^8.23.1`)
- **Variables de entorno:** `dotenv` (`^18.0.10`)

## Estructura del proyecto

```text
miniblog-api/
├── docs/
├── sql/
├── src/
│   ├── routes/
│   │   ├── authors.js
│   │   └── posts.js
│   ├── app.js
│   └── db.js
├── test/
│   └── api.test.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md