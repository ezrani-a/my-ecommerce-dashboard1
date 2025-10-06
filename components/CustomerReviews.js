'use client';

const CustomerReviews = () => {
  const reviews = [
    { id: 1, customer: 'John Doe', product: 'Wireless Headphones', rating: 5, comment: 'Excellent sound quality!', date: '2024-01-15', status: 'Published' },
    { id: 2, customer: 'Jane Smith', product: 'Smart Watch', rating: 4, comment: 'Good features but battery life could be better.', date: '2024-01-14', status: 'Published' },
    { id: 3, customer: 'Mike Johnson', product: 'Laptop Backpack', rating: 3, comment: 'Average quality, zipper broke after 2 weeks.', date: '2024-01-13', status: 'Pending' },
    { id: 4, customer: 'Sarah Wilson', product: 'Phone Case', rating: 5, comment: 'Perfect fit and great protection!', date: '2024-01-12', status: 'Published' }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i 
        key={i} 
        className={`bx ${i < rating ? 'bxs-star' : 'bx-star'}`}
        style={{ color: i < rating ? '#ffc107' : '#ccc' }}
      ></i>
    ));
  };

  return (
    <div className="card">
      <h3>Customer Reviews</h3>
      
      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <div className="reviewer-info">
                <strong>{review.customer}</strong>
                <span>on {review.product}</span>
              </div>
              <div className="review-meta">
                <div className="rating">
                  {renderStars(review.rating)}
                </div>
                <span className="review-date">{review.date}</span>
              </div>
            </div>
            
            <p className="review-comment">{review.comment}</p>
            
            <div className="review-footer">
              <span className={`review-status ${review.status.toLowerCase()}`}>
                {review.status}
              </span>
              <div className="review-actions">
                {review.status === 'Pending' && (
                  <>
                    <button className="btn-approve">Approve</button>
                    <button className="btn-reject">Reject</button>
                  </>
                )}
                <button className="btn-delete">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        h3 {
          margin-bottom: 20px;
          color: var(--text-color);
        }
        
        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .review-item {
          padding: 16px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          background: var(--bg-color);
        }
        
        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 10px;
        }
        
        .reviewer-info {
          display: flex;
          flex-direction: column;
        }
        
        .reviewer-info strong {
          color: var(--text-color);
        }
        
        .reviewer-info span {
          font-size: 0.9rem;
          color: var(--text-color);
          opacity: 0.7;
        }
        
        .review-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 5px;
        }
        
        .rating {
          display: flex;
          gap: 2px;
        }
        
        .review-date {
          font-size: 0.8rem;
          color: var(--text-color);
          opacity: 0.6;
        }
        
        .review-comment {
          color: var(--text-color);
          margin-bottom: 12px;
          line-height: 1.4;
        }
        
        .review-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .review-status {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        
        .review-status.published {
          background: #d4edda;
          color: #155724;
        }
        
        .review-status.pending {
          background: #fff3cd;
          color: #856404;
        }
        
        .review-actions {
          display: flex;
          gap: 8px;
        }
        
        .btn-approve, .btn-reject, .btn-delete {
          padding: 4px 8px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.8rem;
          transition: opacity 0.3s ease;
        }
        
        .btn-approve {
          background: #28a745;
          color: white;
        }
        
        .btn-reject {
          background: #dc3545;
          color: white;
        }
        
        .btn-delete {
          background: #6c757d;
          color: white;
        }
        
        .btn-approve:hover, .btn-reject:hover, .btn-delete:hover {
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
};

export default CustomerReviews;