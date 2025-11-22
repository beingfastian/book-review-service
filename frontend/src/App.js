import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookList from './components/BookList';
import ReviewModal from './components/ReviewModal';
import AddBookModal from './components/AddBookModal';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch books
  const fetchBooks = async (searchVal = '', sortVal = '', pageVal = 1) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchVal) params.append('q', searchVal);
      if (sortVal) params.append('sort', sortVal);
      params.append('page', pageVal);
      params.append('limit', limit);

      const response = await axios.get(`http://localhost:4000/api/books?${params.toString()}`);
      setBooks(response.data.data || []);
      setTotalPages(response.data.pagination?.pages || 1);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to fetch books. Make sure backend is running on port 4000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(searchQuery, sortBy, page);
  }, [page, limit, sortBy]);

  const handleSearch = (value) => {
    setSearchQuery(value);
    setPage(1);
    fetchBooks(value, sortBy, 1);
  };

  const handleSort = (value) => {
    setSortBy(value);
    setPage(1);
  };

  const openReviewModal = (book) => {
    setSelectedBook(book);
    setShowReviewModal(true);
  };

  const closeReviewModal = () => {
    setShowReviewModal(false);
    setSelectedBook(null);
  };

  const openAddBookModal = () => {
    setShowAddBookModal(true);
  };

  const closeAddBookModal = () => {
    setShowAddBookModal(false);
  };

  const handleAddBook = async (bookData) => {
    try {
      await axios.post('http://localhost:4000/api/books', bookData);
      setSuccessMessage('Book added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      closeAddBookModal();
      fetchBooks(searchQuery, sortBy, 1);
      setPage(1);
    } catch (err) {
      console.error('Error adding book:', err);
      setError('Failed to add book. Please try again.');
    }
  };

  const handleReviewSubmit = async (reviewData) => {
    try {
      await axios.post(
        `http://localhost:4000/api/books/${selectedBook.id}/reviews`,
        reviewData
      );
      setSuccessMessage('Review added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      closeReviewModal();
      fetchBooks(searchQuery, sortBy, page);
    } catch (err) {
      console.error('Error adding review:', err);
      setError('Failed to add review. Please try again.');
    }
  };

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div className="App">
      <div className="header">
        <div className="container">
          <h1>📚 Book Review Service</h1>
          <p>Discover and review your favorite books</p>
        </div>
      </div>

      <div className="container">
        {successMessage && <div className="success-message">{successMessage}</div>}
        {error && <div className="error-message">{error}</div>}

        <div className="controls">
          <div className="search-sort-group">
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
              <option value="">No Sort</option>
              <option value="rating">Sort by Rating (High to Low)</option>
              <option value="newest">Sort by Newest Review</option>
            </select>
          </div>
          <button className="button button-primary" onClick={openAddBookModal}>
            ➕ Add New Book
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading books...</div>
        ) : (
          <>
            <BookList books={books} onReviewClick={openReviewModal} />

            {totalPages > 1 && (
              <div className="pagination">
                <button onClick={handlePrevPage} disabled={page === 1}>
                  ← Previous
                </button>
                <span style={{ alignSelf: 'center', padding: '0 10px' }}>
                  Page {page} of {totalPages}
                </span>
                <button onClick={handleNextPage} disabled={page === totalPages}>
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {showReviewModal && selectedBook && (
        <ReviewModal
          book={selectedBook}
          onClose={closeReviewModal}
          onSubmit={handleReviewSubmit}
        />
      )}

      {showAddBookModal && (
        <AddBookModal
          onClose={closeAddBookModal}
          onSubmit={handleAddBook}
        />
      )}
    </div>
  );
}

export default App;
