'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

export default function Products() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [products, setProducts] = useState([
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 129.99, stock: 45, status: 'Active' },
    { id: 2, name: 'Smart Watch', category: 'Electronics', price: 199.99, stock: 8, status: 'Active' },
    { id: 3, name: 'Laptop Backpack', category: 'Accessories', price: 59.99, stock: 23, status: 'Active' },
    { id: 4, name: 'Phone Case', category: 'Accessories', price: 24.99, stock: 0, status: 'Inactive' },
    { id: 5, name: 'USB-C Cable', category: 'Electronics', price: 19.99, stock: 67, status: 'Active' }
  ]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    stock: '',
    status: 'Active'
  });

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

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.stock) {
      const product = {
        id: products.length + 1,
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock)
      };
      setProducts([...products, product]);
      setNewProduct({ name: '', category: 'Electronics', price: '', stock: '', status: 'Active' });
      setShowAddProduct(false);
      alert('Product added successfully!');
    }
  };

  const deleteProduct = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  const toggleProductStatus = (id) => {
    setProducts(products.map(product => 
      product.id === id 
        ? { ...product, status: product.status === 'Active' ? 'Inactive' : 'Active' }
        : product
    ));
  };

  if (!isClient) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header darkMode={darkMode} onDarkModeToggle={toggleDarkMode} />
        
        <div className="card">
          <div className="page-header">
            <h1>Products Management</h1>
            <button 
              className="add-btn"
              onClick={() => setShowAddProduct(true)}
            >
              <i className="bx bx-plus"></i>
              Add Product
            </button>
          </div>

          {showAddProduct && (
            <div className="add-product-form">
              <h3>Add New Product</h3>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                />
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Home">Home</option>
                </select>
                <input
                  type="number"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                />
                <input
                  type="number"
                  placeholder="Stock Quantity"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                />
              </div>
              <div className="form-actions">
                <button className="btn-primary" onClick={handleAddProduct}>
                  Add Product
                </button>
                <button className="btn-secondary" onClick={() => setShowAddProduct(false)}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>${product.price}</td>
                    <td>
                      <span className={`stock-badge ${product.stock === 0 ? 'out-of-stock' : product.stock <= 10 ? 'low-stock' : 'in-stock'}`}>
                        {product.stock} units
                      </span>
                    </td>
                    <td>
                      <span className={`status ${product.status.toLowerCase()}`}>
                        {product.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="action-btn toggle-status"
                          onClick={() => toggleProductStatus(product.id)}
                        >
                          <i className={`bx ${product.status === 'Active' ? 'bx-hide' : 'bx-show'}`}></i>
                        </button>
                        <button className="action-btn edit">
                          <i className="bx bx-edit"></i>
                        </button>
                        <button 
                          className="action-btn delete"
                          onClick={() => deleteProduct(product.id)}
                        >
                          <i className="bx bx-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .add-product-form {
          background: var(--bg-color);
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          border: 1px solid var(--border-color);
        }
        
        .add-product-form h3 {
          margin-bottom: 15px;
          color: var(--text-color);
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 15px;
        }
        
        .form-grid input, .form-grid select {
          padding: 10px;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          background: var(--card-bg);
          color: var(--text-color);
        }
        
        .form-actions {
          display: flex;
          gap: 10px;
        }
        
        .btn-primary {
          background: var(--primary-color);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
        }
        
        .btn-secondary {
          background: var(--border-color);
          color: var(--text-color);
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
        }
        
        .stock-badge {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        
        .stock-badge.in-stock {
          background: #d4edda;
          color: #155724;
        }
        
        .stock-badge.low-stock {
          background: #fff3cd;
          color: #856404;
        }
        
        .stock-badge.out-of-stock {
          background: #f8d7da;
          color: #721c24;
        }
        
        .status {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }
        
        .status.active {
          background: #d4edda;
          color: #155724;
        }
        
        .status.inactive {
          background: #e2e3e5;
          color: #383d41;
        }
        
        .action-buttons {
          display: flex;
          gap: 5px;
        }
        
        .action-btn {
          padding: 6px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: opacity 0.3s ease;
        }
        
        .action-btn.toggle-status {
          background: #17a2b8;
          color: white;
        }
        
        .action-btn.edit {
          background: #ffc107;
          color: white;
        }
        
        .action-btn.delete {
          background: #dc3545;
          color: white;
        }
        
        .action-btn:hover {
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
}