const { sequelize } = require('../config/database');
const BookModel = require('./Book');
const ReviewModel = require('./Review');

const Book = BookModel(sequelize);
const Review = ReviewModel(sequelize);

// Define associations
Review.belongsTo(Book, { foreignKey: 'bookId', onDelete: 'CASCADE' });
Book.hasMany(Review, { foreignKey: 'bookId', onDelete: 'CASCADE' });

module.exports = {
  sequelize,
  Book,
  Review
};
