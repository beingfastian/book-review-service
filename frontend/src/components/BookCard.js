import React, { useState } from 'react';
import axios from 'axios';

function BookCard({ book, onReviewClick }) {
  const [showReviews, setShowReviews] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleViewReviews = async () => {
    if (showReviews) {
      setShowReviews(false);
      return;
    }

    setLoadingReviews(true);
    try {
      const response = await axios.get(`http://localhost:4000/api/books/${book.id}/reviews`);
      setReviews(response.data || []);
      setShowReviews(true);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoadingReviews(false);
    }
  };

  if (!book) return null;

  return (
    <div className="book-card">
      <h3>{book.title || 'Untitled'}</h3>
      <p><strong>Author:</strong> {book.author || 'Unknown'}</p>
      
      {book.publishedYear && (
        <p><strong>Published:</strong> {book.publishedYear}</p>
      )}

      {book.description && (
        <p>{book.description}</p>
      )}

      <div className="book-meta">
        <span className="rating">
          ⭐ {book.avgRating !== null ? `${book.avgRating}` : 'No ratings'}
        </span>
      </div>

      {book.latestReview && (
        <div className="latest-comment">
          <strong>Latest Review:</strong>
          <p>"{book.latestReview.comment}"</p>
          <small>{formatDate(book.latestReview.createdAt)}</small>
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
        <button
          className="button button-primary"
          onClick={() => onReviewClick(book)}
          style={{ flex: 1 }}
        >
          ✍️ Add Review
        </button>
        <button
          className="button button-secondary"
          onClick={handleViewReviews}
          style={{ flex: 1 }}
        >
          {showReviews ? '👁️ Hide' : '👁️ View'} Reviews
        </button>
      </div>

      {showReviews && (
        <div style={{ marginTop: '15px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <h4 style={{ marginBottom: '10px', color: '#333' }}>
            All Reviews ({reviews.length})
          </h4>
          {loadingReviews ? (
            <p style={{ color: '#999' }}>Loading reviews...</p>
          ) : reviews.length > 0 ? (
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {reviews.map((review) => (
                <div 
                  key={review.id} 
                  style={{
                    padding: '10px',
                    marginBottom: '10px',
                    backgroundColor: '#f9fafb',
                    borderRadius: '4px',
                    borderLeft: '3px solid #667eea'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                    <strong style={{ color: '#333' }}>{review.reviewerName}</strong>
                    <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>⭐ {review.rating}</span>
                  </div>
                  <p style={{ color: '#666', fontSize: '0.95rem', margin: '5px 0' }}>{review.comment}</p>
                  <small style={{ color: '#999' }}>{formatDate(review.createdAt)}</small>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#999' }}>No reviews yet. Be the first to review!</p>
          )}
        </div>
      )}
    </div>
  );
}

export default BookCard;
