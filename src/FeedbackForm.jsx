import React, { useState } from 'react';

function FeedbackForm({ addFeedback }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    message: '',
    rating: 5
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRatingChange = (ratingValue) => {
    setFormData({ ...formData, rating: ratingValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    addFeedback(formData);
    
    setFormData({
      name: '',
      email: '',
      contact: '',
      message: '',
      rating: 5
    });
  };

  return (
    <div className="form-container">
      <div className="glass-panel">
        <div className="panel-header">
          <h2 className="form-title">Share Your Experience</h2>
          <p className="form-subtitle">We would love to hear your thoughts</p>
        </div>
        
        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-row">
            <div className="form-group half-width">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-input" placeholder="John Doe" />
            </div>

            <div className="form-group half-width">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" placeholder="john@example.com" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group half-width">
              <label className="form-label">Phone Number</label>
              <input type="tel" name="contact" value={formData.contact} onChange={handleChange} required className="form-input" placeholder="+1 (234) 567-8900" />
            </div>

            <div className="form-group half-width">
              <label className="form-label">Rate Us</label>
              <div className="star-rating-input">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span 
                    key={star}
                    className={`star ${formData.rating >= star ? 'active' : ''}`}
                    onClick={() => handleRatingChange(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Your Feedback</label>
            <textarea name="message" value={formData.message} onChange={handleChange} rows="4" required className="form-input" placeholder="Tell us how we can improve..." />
          </div>

          <button type="submit" className="submit-btn">
            <span className="btn-text">Submit Feedback</span>
            <span className="btn-icon">→</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default FeedbackForm;