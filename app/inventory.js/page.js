'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

export default function Inventory() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Wireless Headphones', sku: 'WH-001', category: 'Electronics', currentStock: 45, lowStockThreshold: 10, cost: 89.99, price: 129.99, status: 'In Stock' },
    { id: 2, name: 'Smart Watch', sku: 'SW-002', category: 'Electronics', currentStock: 8, lowStockThreshold: 5, cost: 149.99, price: 199.99, status: 'Low Stock' },
    { id: 3, name: 'Laptop Backpack', sku: 'LB-003', category: 'Accessories', currentStock: 23, lowStockThreshold: 15, cost: 35.99, price: 59.99, status: 'In Stock' },
    { id: 4, name: 'Phone Case', sku: 'PC-004', category: 'Accessories', currentStock: 0, lowStockThreshold: 10, cost: 12.99, price: 24.99, status: 'Out of Stock' },
    { id: 5, name: 'USB-C Cable', sku: 'UC-005', category: 'Electronics', currentStock: 67, lowStockThreshold: 20, cost: 8.99, price: 19.99, status: 'In Stock' },
    { id: 6, name: 'Bluetooth Speaker', sku: 'BS-006', category: 'Electronics', currentStock: 3, lowStockThreshold: 5, cost: 45.99, price: 79.99, status: 'Low Stock' }
  ]);
  const [showRestockForm, setShowRestockForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [restockQuantity, setRestockQuantity] = useState('');

  useEffect(() => {
    setIsClient(true);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const getStockStatus = (currentStock, lowStockThreshold) => {
    if (currentStock === 0) return 'out-of-stock';
    if (currentStock <= lowStockThreshold) return 'low-stock';
    return 'in-stock';
  };

  const handleRestock = (product) => {
    setSelectedProduct(product);
    setRestockQuantity('');
    setShowRestockForm(true);
  };

  const submitRestock = () => {
    if (restockQuantity && selectedProduct) {
      const quantity = parseInt(restockQuantity);
      if (quantity > 0) {
        setInventory(inventory.map(item =>
          item.id === selectedProduct.id
            ? { ...item, currentStock: item.currentStock + quantity }
            : item
        ));
        setShowRestockForm(false);
        setSelectedProduct(null);
        setRestockQuantity('');
        alert(`Successfully restocked ${quantity} units of ${selectedProduct.name}`);
      }
    }
  };

  const getStockValue = (stock, cost) => {
    return (stock * cost).toFixed(2);
  };

  const totalInventoryValue = inventory.reduce((total, item) => total + (item.currentStock * item.cost), 0);
  const lowStockItems = inventory.filter(item => getStockStatus(item.currentStock, item.lowStockThreshold) === 'low-stock').length;
  const outOfStockItems = inventory.filter(item => getStockStatus(item.currentStock, item.lowStockThreshold) === 'out-of-stock').length;

  if (!isClient) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header darkMode={darkMode} onDarkModeToggle={toggleDarkMode} />
        
        <div className="card">
          <div className="page-header">
            <h1>Inventory Management</h1>
            <div className="inventory-stats">
              <div className="stat-item">
                <span className="stat-value">${totalInventoryValue.toLocaleString()}</span>
                <span className="stat-label">Total Inventory Value</span>
              </div>
              <div className="stat-item">
                <span className="stat-value warning">{lowStockItems}</span>
                <span className="stat-label">Low Stock Items</span>
              </div>
              <div className="stat-item">
                <span className="stat-value danger">{outOfStockItems}</span>
                <span className="stat-label">Out of Stock</span>
              </div>
            </div>
          </div>

          {showRestockForm && selectedProduct && (
            <div className="restock-modal">
              <div className="modal-content">
                <h3>Restock {selectedProduct.name}</h3>
                <p>Current Stock: {selectedProduct.currentStock} units</p>
                <div className="form-group">
                  <label>Restock Quantity:</label>
                  <input
                    type="number"
                    value={restockQuantity}
                    onChange={(e) => setRestockQuantity(e.target.value)}
                    min="1"
                    placeholder="Enter quantity"
                  />
                </div>
                <div className="modal-actions">
                  <button className="btn-primary" onClick={submitRestock}>
                    Confirm Restock
                  </button>
                  <button className="btn-secondary" onClick={() => setShowRestockForm(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Current Stock</th>
                  <th>Low Stock Alert</th>
                  <th>Stock Value</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => {
                  const stockStatus = getStockStatus(item.currentStock, item.lowStockThreshold);
                  return (
                    <tr key={item.id} className={stockStatus}>
                      <td>
                        <div className="product-info">
                          <div className="product-avatar">
                            {item.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span>{item.name}</span>
                        </div>
                      </td>
                      <td>{item.sku}</td>
                      <td>{item.category}</td>
                      <td>
                        <div className="stock-info">
                          <span>{item.currentStock} units</span>
                          <div className="stock-bar">
                            <div 
                              className={`stock-fill ${stockStatus}`}
                              style={{ 
                                width: `${Math.min((item.currentStock / (item.lowStockThreshold * 3)) * 100, 100)}%` 
                              }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>{item.lowStockThreshold} units</td>
                      <td>${getStockValue(item.currentStock, item.cost)}</td>
                      <td>
                        <span className={`stock-status ${stockStatus}`}>
                          {stockStatus === 'in-stock' ? 'In Stock' : 
                           stockStatus === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            className="action-btn restock"
                            onClick={() => handleRestock(item)}
                          >
                            <i className="bx bx-refresh"></i>
                            Restock
                          </button>
                          <button className="action-btn edit">
                            <i className="bx bx-edit"></i>
                          </button>
                          <button className="action-btn view">
                            <i className="bx bx-show"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="inventory-actions">
            <button className="btn-primary">
              <i className="bx bx-download"></i>
              Export Inventory Report
            </button>
            <button className="btn-secondary">
              <i className="bx bx-bell"></i>
              Set Stock Alerts
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 20px;
        }
        
        .inventory-stats {
          display: flex;
          gap: 30px;
        }
        
        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        
        .stat-value {
          font-size: 2rem;
          font-weight: bold;
          color: var(--primary-color);
        }
        
        .stat-value.warning {
          color: #ffc107;
        }
        
        .stat-value.danger {
          color: #dc3545;
        }
        
        .stat-label {
          font-size: 0.9rem;
          color: var(--text-color);
          opacity: 0.7;
          margin-top: 5px;
        }
        
        .restock-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        
        .modal-content {
          background: var(--card-bg);
          padding: 30px;
          border-radius: 12px;
          min-width: 400px;
          max-width: 500px;
        }
        
        .modal-content h3 {
          margin-bottom: 15px;
          color: var(--text-color);
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: var(--text-color);
          font-weight: 500;
        }
        
        .form-group input {
          width: 100%;
          padding: 10px;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          background: var(--bg-color);
          color: var(--text-color);
        }
        
        .modal-actions {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
        }
        
        .product-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .product-avatar {
          width: 36px;
          height: 36px;
          border-radius: 6px;
          background: var(--primary-color);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.8rem;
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
          padding: 6px 10px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.8rem;
        }
        
        .action-btn.restock {
          background: #28a745;
          color: white;
        }
        
        .action-btn.edit {
          background: #ffc107;
          color: white;
        }
        
        .action-btn.view {
          background: #17a2b8;
          color: white;
        }
        
        .action-btn:hover {
          opacity: 0.8;
        }
        
        .inventory-actions {
          display: flex;
          gap: 15px;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid var(--border-color);
        }
        
        .btn-primary, .btn-secondary {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background-color 0.3s ease;
        }
        
        .btn-primary {
          background: var(--primary-color);
          color: white;
        }
        
        .btn-secondary {
          background: var(--border-color);
          color: var(--text-color);
        }
        
        .btn-primary:hover {
          background: var(--secondary-color);
        }
        
        .btn-secondary:hover {
          background: #dee2e6;
        }
        
        /* Row highlighting based on stock status */
        tr.low-stock {
          background: rgba(255, 193, 7, 0.05);
        }
        
        tr.out-of-stock {
          background: rgba(220, 53, 69, 0.05);
        }
        
        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .inventory-stats {
            width: 100%;
            justify-content: space-between;
          }
          
          .stat-value {
            font-size: 1.5rem;
          }
          
          .modal-content {
            min-width: 90%;
            margin: 20px;
          }
        }
      `}</style>
    </div>
  );
}