'use client';
const StatsCards = () => {
  const stats = [
    { icon: 'bx-shopping-bag', value: '1,234', label: 'Total Orders', color: '#4361ee' },
    { icon: 'bx-dollar-circle', value: '$45,678', label: 'Total Revenue', color: '#4cc9f0' },
    { icon: 'bx-user', value: '8,901', label: 'Customers', color: '#f72585' },
    { icon: 'bx-trending-up', value: '12.5%', label: 'Growth', color: '#7209b7' }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card" style={{ background: `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)` }}>
          <div className="stat-icon">
            <i className={`bx ${stat.icon}`}></i>
          </div>
          <h3>{stat.value}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
      
      <style jsx>{`
        .stat-card {
          position: relative;
          overflow: hidden;
        }
        
        .stat-icon {
          position: absolute;
          top: 20px;
          right: 20px;
          font-size: 2rem;
          opacity: 0.3;
        }
        
        .stat-card h3 {
          font-size: 2rem;
          margin-bottom: 8px;
          margin-top: 10px;
        }
        
        .stat-card p {
          opacity: 0.9;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};

export default StatsCards;