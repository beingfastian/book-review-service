const { Book, Review } = require('../models');

// POST /api/books/:bookId/reviews - Add a review
exports.addReview = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { rating, comment, reviewerName } = req.body;

    // Validate input
    if (!rating || !comment || !reviewerName) {
      return res.status(400).json({ 
        error: 'Rating, comment, and reviewerName are required' 
      });
    }

    const ratingNum = parseInt(rating);
    if (ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ 
        error: 'Rating must be between 1 and 5' 
      });
    }

    // Check if book exists
    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const review = await Review.create({
      bookId,
      rating: ratingNum,
      comment: comment.trim(),
      reviewerName: reviewerName.trim()
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ error: error.message });
  }
};

// GET /api/books/:bookId/reviews - Get all reviews for a book
exports.getReviewsByBook = async (req, res) => {
  try {
    const { bookId } = req.params;

    // Check if book exists
    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const reviews = await Review.findAll({
      where: { bookId },
      order: [['createdAt', 'DESC']]
    });

    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: error.message });
  }
};
