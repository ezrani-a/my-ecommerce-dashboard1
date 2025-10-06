'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

export default function Customers() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1-555-0101', orders: 5, totalSpent: 1250, joinDate: '2023-01-15', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1-555-0102', orders: 12, totalSpent: 2899, joinDate: '2022-11-20', status: 'Active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+1-555-0103', orders: 2, totalSpent: 450, joinDate: '2024-01-05', status: 'Active' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+1-555-0104', orders: 8, totalSpent: 1675, joinDate: '2023-03-10', status: 'Inactive' },
    { id: 5, name: 'Tom Brown', email: 'tom@example.com', phone: '+1-555-0105', orders: 15, totalSpent: 3420, joinDate: '2022-08-15', status: 'Active' }
  ]);
  const [searchTerm, setSearchTerm] = useState('');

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

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleCustomerStatus = (id) => {
    setCustomers(customers.map(customer => 
      customer.id === id 
        ? { ...customer, status: customer.status === 'Active' ? 'Inactive' : 'Active' }
        : customer
    ));
  };

  const deleteCustomer = (id) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      setCustomers(customers.filter(customer => customer.id !== id));
    }
  };

  if (!isClient) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header darkMode={darkMode} onDarkModeToggle={toggleDarkMode} />
        
        <div className="card">
          <div className="page-header">
            <h1>Customers Management</h1>
            <div className="search-box">
              <i className="bx bx-search"></i>
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Orders</th>
                  <th>Total Spent</th>
                  <th>Join Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span>{customer.name}</span>
                      </div>
                    </td>
                    <td>{customer.email}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.orders}</td>
                    <td>${customer.totalSpent}</td>
                    <td>{customer.joinDate}</td>
                    <td>
                      <span className={`status ${customer.status.toLowerCase()}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="action-btn toggle-status"
                          onClick={() => toggleCustomerStatus(customer.id)}
                        >
                          <i className={`bx ${customer.status === 'Active' ? 'bx-user-x' : 'bx-user-check'}`}></i>
                        </button>
                        <button className="action-btn view">
                          <i className="bx bx-show"></i>
                        </button>
                        <button className="action-btn edit">
                          <i className="bx bx-edit"></i>
                        </button>
                        <button 
                          className="action-btn delete"
                          onClick={() => deleteCustomer(customer.id)}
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

          <div className="customer-stats">
            <div className="stat-card">
              <h3>{customers.length}</h3>
              <p>Total Customers</p>
            </div>
            <div className="stat-card">
              <h3>{customers.filter(c => c.status === 'Active').length}</h3>
              <p>Active Customers</p>
            </div>
            <div className="stat-card">
              <h3>${customers.reduce((sum, customer) => sum + customer.totalSpent, 0)}</h3>
              <p>Total Revenue</p>
            </div>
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
          gap: 15px;
        }
        
        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .search-box i {
          position: absolute;
          left: 12px;
          color: var(--text-color);
          opacity: 0.6;
        }
        
        .search-box input {
          padding: 10px 10px 10px 35px;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          background: var(--bg-color);
          color: var(--text-color);
          min-width: 250px;
        }
        
        .customer-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .customer-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--primary-color);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.8rem;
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
        
        .action-btn.view {
          background: #6c757d;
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
        
        .customer-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-top: 30px;
        }
        
        .customer-stats .stat-card {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: white;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
        }
        
        .customer-stats .stat-card h3 {
          font-size: 2rem;
          margin-bottom: 8px;
        }
        
        .customer-stats .stat-card p {
          opacity: 0.9;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
}