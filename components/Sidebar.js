'use client';

const Sidebar = ({ isCollapsed, onToggle }) => {
  const menuItems = [
    { icon: 'bx-home', label: 'Dashboard', href: '/' },
    { icon: 'bx-shopping-bag', label: 'Orders', href: '/orders' },
    { icon: 'bx-package', label: 'Products', href: '/products' },
    { icon: 'bx-user', label: 'Customers', href: '/customers' },
    { icon: 'bx-bar-chart', label: 'Analytics', href: '/analytics' },
     { icon: 'bx-cube', label: 'Inventory', href: '/inventory' },
    { icon: 'bx-cog', label: 'Settings', href: '/settings' }
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h2>{isCollapsed ? 'ED' : 'E-Commerce Dashboard'}</h2>
        <button onClick={onToggle} className="toggle-btn">
          <i className={`bx ${isCollapsed ? 'bx-chevron-right' : 'bx-chevron-left'}`}></i>
        </button>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <a key={index} href={item.href} className="nav-item">
            <i className={`bx ${item.icon}`}></i>
            {!isCollapsed && <span>{item.label}</span>}
          </a>
        ))}
      </nav>
      
      <style jsx>{`
        .sidebar {
          width: 250px;
          background: var(--sidebar-bg);
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          transition: width 0.3s ease;
          box-shadow: var(--shadow);
          z-index: 1000;
        }
        
        .sidebar.collapsed {
          width: 70px;
        }
        
        .sidebar-header {
          padding: 20px;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .sidebar-header h2 {
          font-size: 1.2rem;
          color: var(--primary-color);
          white-space: nowrap;
          overflow: hidden;
        }
        
        .toggle-btn {
          background: none;
          border: none;
          color: var(--text-color);
          cursor: pointer;
          font-size: 1.2rem;
          padding: 5px;
        }
        
        .sidebar-nav {
          padding: 20px 0;
        }
        
        .nav-item {
          display: flex;
          align-items: center;
          padding: 15px 20px;
          color: var(--text-color);
          text-decoration: none;
          transition: all 0.3s ease;
          white-space: nowrap;
          overflow: hidden;
        }
        
        .nav-item:hover {
          background-color: var(--primary-color);
          color: white;
        }
        
        .nav-item i {
          font-size: 1.3rem;
          margin-right: 15px;
          min-width: 20px;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
          }
          
          .sidebar.active {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Sidebar;