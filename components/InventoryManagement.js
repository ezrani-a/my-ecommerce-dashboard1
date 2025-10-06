'use client';

const InventoryManagement = () => {
  const inventoryItems = [
    { id: 1, name: 'Wireless Headphones', sku: 'WH-001', stock: 45, lowStock: 10, status: 'In Stock' },
    { id: 2, name: 'Smart Watch', sku: 'SW-002', stock: 8, lowStock: 5, status: 'Low Stock' },
    { id: 3, name: 'Laptop Backpack', sku: 'LB-003', stock: 23, lowStock: 15, status: 'In Stock' },
    { id: 4, name: 'Phone Case', sku: 'PC-004', stock: 0, lowStock: 10, status: 'Out of Stock' },
    { id: 5, name: 'USB-C Cable', sku: 'UC-005', stock: 67, lowStock: 20, status: 'In Stock' }
  ];

  const getStockStatus = (stock, lowStock) => {
    if (stock === 0) return 'out-of-stock';
    if (stock <= lowStock) return 'low-stock';
    return 'in-stock';
  };

  return (
    <div className="card">
      <div className="inventory-header">
        <h3>Inventory Management</h3>
        <button className="add-btn">
          <i className="bx bx-plus"></i>
          Add Product
        </button>
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>SKU</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventoryItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.sku}</td>
                <td>
                  <div className="stock-info">
                    <span>{item.stock} units</span>
                    {item.stock > 0 && (
                      <div className="stock-bar">
                        <div 
                          className={`stock-fill ${getStockStatus(item.stock, item.lowStock)}`}
                          style={{ width: `${Math.min((item.stock / (item.lowStock * 3)) * 100, 100)}%` }}
                        ></div>
                      </div>
                    )}
                  </div>
                </td>
                <td>
                  <span className={`stock-status ${getStockStatus(item.stock, item.lowStock)}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit">
                      <i className="bx bx-edit"></i>
                    </button>
                    <button className="action-btn restock">
                      <i className="bx bx-refresh"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <style jsx>{`
        .inventory-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .inventory-header h3 {
          color: var(--text-color);
        }
        
        .add-btn {
          background: var(--primary-color);
          color: white;
          border: none;
          padding: 10px 16px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background-color 0.3s ease;
        }
        
        .add-btn:hover {
          background: var(--secondary-color);
        }
        
        .stock-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        
        .stock-bar {
          width: 80px;
          height: 6px;
          background: var(--border-color);
          border-radius: 3px;
          overflow: hidden;
        }
        
        .stock-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 0.3s ease;
        }
        
        .stock-fill.in-stock {
          background: #28a745;
        }
        
        .stock-fill.low-stock {
          background: #ffc107;
        }
        
        .stock-fill.out-of-stock {
          background: #dc3545;
          width: 100% !important;
        }
        
        .stock-status {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        
        .stock-status.in-stock {
          background: #d4edda;
          color: #155724;
        }
        
        .stock-status.low-stock {
          background: #fff3cd;
          color: #856404;
        }
        
        .stock-status.out-of-stock {
          background: #f8d7da;
          color: #721c24;
        }
        
        .action-buttons {
          display: flex;
          gap: 8px;
        }
        
        .action-btn {
          padding: 6px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        
        .action-btn.edit {
          background: #17a2b8;
          color: white;
        }
        
        .action-btn.restock {
          background: #28a745;
          color: white;
        }
        
        .action-btn:hover {
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
};

export default InventoryManagement;