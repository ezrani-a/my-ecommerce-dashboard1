'use client';

const RecentActivities = () => {
  const activities = [
    { id: 1, type: 'order', description: 'New order #ORD-015 placed', time: '2 minutes ago', icon: 'bx-shopping-bag', color: '#4361ee' },
    { id: 2, type: 'user', description: 'New customer registered', time: '1 hour ago', icon: 'bx-user-plus', color: '#4cc9f0' },
    { id: 3, type: 'product', description: 'Product "Wireless Earbuds" low stock', time: '3 hours ago', icon: 'bx-package', color: '#f72585' },
    { id: 4, type: 'payment', description: 'Payment received for order #ORD-014', time: '5 hours ago', icon: 'bx-credit-card', color: '#7209b7' },
    { id: 5, type: 'review', description: 'New 5-star review received', time: '1 day ago', icon: 'bx-star', color: '#ff9e00' }
  ];

  return (
    <div className="card">
      <h3>Recent Activities</h3>
      
      <div className="activities-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon" style={{ backgroundColor: activity.color }}>
              <i className={`bx ${activity.icon}`}></i>
            </div>
            <div className="activity-content">
              <p className="activity-description">{activity.description}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        h3 {
          margin-bottom: 20px;
          color: var(--text-color);
        }
        
        .activities-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px;
          border-radius: 8px;
          transition: background-color 0.3s ease;
        }
        
        .activity-item:hover {
          background-color: var(--bg-color);
        }
        
        .activity-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }
        
        .activity-content {
          flex: 1;
        }
        
        .activity-description {
          color: var(--text-color);
          margin-bottom: 4px;
          font-size: 0.9rem;
        }
        
        .activity-time {
          font-size: 0.8rem;
          color: var(--text-color);
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
};

export default RecentActivities;