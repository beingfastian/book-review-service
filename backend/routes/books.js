const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// POST /api/books — Create a new book
router.post('/', bookController.createBook);

// GET /api/books — Get all books
router.get('/', bookController.getAllBooks);

// GET /api/books/:id — Get a single book
router.get('/:id', bookController.getBookById);

module.exports = router;
