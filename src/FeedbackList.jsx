import React from 'react';

function FeedbackList({ feedbacks }) {
  return (
    <div className="list-container">
      <div className="list-header">
        <h2 className="list-title">Recent Submissions</h2>
        <span className="badge">{feedbacks.length} Feedbacks</span>
      </div>
      
      {feedbacks.length === 0 ? (
        <div className="empty-state glass-panel">
          <div className="empty-icon">📝</div>
          <h3>No feedback yet</h3>
          <p>Be the first to share your thoughts with us!</p>
        </div>
      ) : (
        <ul className="feedback-grid">
          {feedbacks.map((feedback, index) => (
            <li key={index} className="feedback-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="card-header">
                <div className="user-info">
                  <div className="avatar">{feedback.name ? feedback.name.charAt(0).toUpperCase() : '?'}</div>
                  <div>
                    <h4 className="user-name">{feedback.name}</h4>
                    <span className="user-email">{feedback.email}</span>
                  </div>
                </div>
                <div className="rating-display">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={`star-icon ${i < (feedback.rating || 5) ? 'filled' : 'empty'}`}>★</span>
                  ))}
                </div>
              </div>
              <div className="card-body">
                <p className="feedback-text">"{feedback.message}"</p>
              </div>
              <div className="card-footer">
                <span className="contact-badge">📞 {feedback.contact}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeedbackList;