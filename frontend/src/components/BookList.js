import React from 'react';
import BookCard from './BookCard';

function BookList({ books, onReviewClick }) {
  if (!books || books.length === 0) {
    return (
      <div className="loading">
        <p>📭 No books found.</p>
        <p style={{ marginTop: '10px', color: '#999' }}>Start by adding some books!</p>
      </div>
    );
  }

  return (
    <div className="books-grid">
      {books.map((book) => (
        <BookCard
          key={book.id || book._id}
          book={book}
          onReviewClick={onReviewClick}
        />
      ))}
    </div>
  );
}

export default BookList;
