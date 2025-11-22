const express = require('express');
const router = express.Router({ mergeParams: true });
const reviewController = require('../controllers/reviewController');

// POST /api/books/:bookId/reviews — Add a review
router.post('/', reviewController.addReview);

// GET /api/books/:bookId/reviews — Fetch all reviews for a book
router.get('/', reviewController.getReviewsByBook);

module.exports = router;
