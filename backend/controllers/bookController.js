const { Book, Review } = require('../models');
const { Op } = require('sequelize');

// Helper: Compute avgRating and latestReview
const enrichBook = async (book) => {
  const reviews = await Review.findAll({
    where: { bookId: book.id },
    order: [['createdAt', 'DESC']],
    raw: true
  });

  let avgRating = null;
  let latestReview = null;

  if (reviews.length > 0) {
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    avgRating = +(sum / reviews.length).toFixed(2);
    latestReview = {
      comment: reviews[0].comment,
      createdAt: reviews[0].createdAt
    };
  }

  return {
    ...book.toJSON(),
    avgRating,
    latestReview
  };
};

// POST /api/books - Create a new book
exports.createBook = async (req, res) => {
  try {
    const { title, author, description, publishedYear } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: 'Title and author are required' });
    }

    const book = await Book.create({
      title: title.trim(),
      author: author.trim(),
      description: description?.trim() || '',
      publishedYear: publishedYear || null
    });

    res.status(201).json(await enrichBook(book));
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({ error: error.message });
  }
};

// GET /api/books - Get all books with filters, sort, and pagination
exports.getAllBooks = async (req, res) => {
  try {
    const { q, sort, page = 1, limit = 10 } = req.query;

    let where = {};
    if (q) {
      where = {
        [Op.or]: [
          { title: { [Op.like]: `%${q}%` } },
          { author: { [Op.like]: `%${q}%` } }
        ]
      };
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit)) || 10;
    const offset = (pageNum - 1) * limitNum;

    const { count, rows } = await Book.findAndCountAll({
      where,
      limit: limitNum,
      offset,
      order: [['createdAt', 'DESC']]
    });

    // Enrich books with avgRating and latestReview
    let enrichedBooks = await Promise.all(rows.map(enrichBook));

    // Sorting
    if (sort === 'rating') {
      enrichedBooks.sort((a, b) => (b.avgRating || 0) - (a.avgRating || 0));
    } else if (sort === 'newest') {
      enrichedBooks.sort((a, b) => {
        const timeA = a.latestReview?.createdAt ? new Date(a.latestReview.createdAt) : new Date(0);
        const timeB = b.latestReview?.createdAt ? new Date(b.latestReview.createdAt) : new Date(0);
        return timeB - timeA;
      });
    }

    res.json({
      data: enrichedBooks,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: count,
        pages: Math.ceil(count / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: error.message });
  }
};

// GET /api/books/:id - Get a single book
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(await enrichBook(book));
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ error: error.message });
  }
};
