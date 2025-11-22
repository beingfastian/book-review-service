# 📚 Book Review Service

Lightweight full-stack app — React frontend and Node/Express backend. The backend uses Sequelize + MySQL with migrations (automatic schema creation). Frontend is a React SPA that consumes the REST APIs.

---

## Quick overview

- Backend: Node, Express, Sequelize (MySQL)
- Frontend: React, Axios
- Migrations: Sequelize CLI (migrations in `backend/migrations`)
- DB bootstrap: `backend/scripts/createDatabase.js` (creates the DB if missing)
- Key scripts: `npm run init` (create DB + run migrations), `npm start` (start server)

---

## Prerequisites

- Node.js (v14+)
- npm
- MySQL server (local or accessible host)
- Optional: MySQL Workbench for inspecting the DB

---

## Environment

Backend `.env` (backend/.env)
```
PORT=4000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=book_review_db
```

Frontend `.env` (frontend/.env)
```
REACT_APP_API_URL=http://localhost:4000
```

---

## Setup (backend)

1. Install dependencies
```bash
cd backend
npm install
```

2. Create database and run migrations (recommended)
```bash
# creates DB if missing and runs migrations
npm run init
```

`npm run init` runs:
- `node scripts/createDatabase.js` (creates database)
- `sequelize-cli db:migrate` (runs migrations -> creates tables)

3. Start backend
```bash
npm start
# or for development with reload
npm run dev
```

Server will listen on the `PORT` from `.env` (default 4000).

If you prefer manual steps:
```bash
# create DB only
npm run setup:db

# run migrations only
npm run migrate
```

---

## Setup (frontend)

1. Install dependencies
```bash
cd frontend
npm install
```

2. Run dev server
```bash
npm start
```

Frontend default URL: `http://localhost:3000` (adjust proxy or REACT_APP_API_URL if backend runs elsewhere).

---

## API (examples)

Base URL: http://localhost:4000

- Create book
  POST /api/books
  Body: { title, author, description?, publishedYear? }

- Get all books (search / sort / paginate)
  GET /api/books?q=search&sort=rating|newest&page=1&limit=10

- Get single book
  GET /api/books/:id

- Add review
  POST /api/books/:bookId/reviews
  Body: { rating: 1-5, comment, reviewerName }

- Get reviews for book
  GET /api/books/:bookId/reviews

Health:
GET /health

---

## Development commands (backend)

From `backend/`:
- `npm run init` — create DB (if missing) and run migrations
- `npm run setup:db` — create DB only
- `npm run migrate` — run migrations
- `npm start` — start server
- `npm run dev` — start server with nodemon

---

## Troubleshooting

- ERROR: Unknown database 'book_review_db'  
  -> Run `npm run setup:db` or `npm run init`.

- ERROR: Access denied for user 'root'@'localhost'  
  -> Check credentials in `backend/.env`. Ensure MySQL user and password are correct and user has permissions.

- ERROR: connect ECONNREFUSED  
  -> Start MySQL service (platform specific). Example on Windows:
  `net start MySQL80` (or start via services / Workbench)

- Migrations failing due to permissions:
  -> Ensure the DB user in `.env` can CREATE and ALTER databases/tables or create DB manually and then run migrations.

- If Sequelize CLI not found:
  -> Ensure `sequelize-cli` is installed as devDependency (run `npm install` in backend).

---

## Database notes

- Migrations: `backend/migrations/001-create-books.js`, `002-create-reviews.js`
- Models: `backend/models/Book.js`, `backend/models/Review.js` (associations in `models/index.js`)
- Relationship: One Book has many Reviews (foreign key `bookId`, cascade on delete)
- IDs: UUID primary keys; timestamps provided by Sequelize

---

## Useful MySQL commands

```sql
-- connect
mysql -u root -p

-- list DBs
SHOW DATABASES;

-- see tables
USE book_review_db;
SHOW TABLES;
DESCRIBE books;
DESCRIBE reviews;
```

---

## Testing via curl (quick)

Create book:
```bash
curl -X POST http://localhost:4000/api/books \
 -H "Content-Type: application/json" \
 -d '{"title":"1984","author":"Orwell","publishedYear":1949}'
```

Add review:
```bash
curl -X POST http://localhost:4000/api/books/<bookId>/reviews \
 -H "Content-Type: application/json" \
 -d '{"rating":5,"comment":"Excellent","reviewerName":"Alice"}'
```

Get books:
```bash
curl "http://localhost:4000/api/books?sort=rating&page=1&limit=10"
```

---

## Notes

- This repo supports both JSON-file mode (previous) and MySQL migration mode; current recommended flow uses MySQL + migrations.
- Keep `.env` secure and do not commit credentials.

---

MIT
