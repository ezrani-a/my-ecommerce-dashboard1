'use client';
const ProductInsights = () => {
  const topProducts = [
    { name: 'Wireless Headphones', sales: 234, revenue: '$23,400' },
    { name: 'Smart Watch', sales: 189, revenue: '$37,800' },
    { name: 'Laptop Backpack', sales: 156, revenue: '$15,600' },
    { name: 'Phone Case', sales: 142, revenue: '$7,100' },
    { name: 'USB-C Cable', sales: 128, revenue: '$3,840' }
  ];

  return (
    <div className="card">
      <h2>Most Sold Products This Week</h2>
      <div className="products-list">
        {topProducts.map((product, index) => (
          <div key={index} className="product-item">
            <div className="product-image"></div>
            <div className="product-info">
              <h4>{product.name}</h4>
              <div className="product-stats">
                <span>{product.sales} units</span>
                <span>{product.revenue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        h2 {
          margin-bottom: 20px;
          color: var(--text-color);
        }
        
        .products-list {
          margin-top: 15px;
        }
        
        .product-info h4 {
          margin-bottom: 5px;
          color: var(--text-color);
        }
        
        .product-stats {
          display: flex;
          gap: 15px;
          font-size: 0.9rem;
          color: var(--text-color);
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
};

export default ProductInsights;