import React, { useState } from 'react';

function ReviewModal({ book, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    rating: 5,
    comment: '',
    reviewerName: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.reviewerName.trim()) {
      newErrors.reviewerName = 'Name is required';
    }
    
    if (!formData.comment.trim()) {
      newErrors.comment = 'Comment is required';
    } else if (formData.comment.trim().length < 5) {
      newErrors.comment = 'Comment must be at least 5 characters';
    }
    
    if (!formData.rating || formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({ rating: 5, comment: '', reviewerName: '' });
      setErrors({});
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add Review for "{book?.title || 'Book'}"</h2>
        <p style={{ color: '#666', marginBottom: '15px' }}>
          <strong>Author:</strong> {book?.author}
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reviewerName">Your Name *</label>
            <input
              type="text"
              id="reviewerName"
              name="reviewerName"
              value={formData.reviewerName}
              onChange={handleChange}
              placeholder="Enter your name"
            />
            {errors.reviewerName && <div className="error">{errors.reviewerName}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (1-5) *</label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
            >
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>
            {errors.rating && <div className="error">{errors.rating}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="comment">Comment *</label>
            <textarea
              id="comment"
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              placeholder="Share your thoughts about this book..."
            />
            {errors.comment && <div className="error">{errors.comment}</div>}
          </div>

          <div className="modal-buttons">
            <button type="button" className="button button-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="button button-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReviewModal;
