'use client';
const Header = ({ darkMode, onDarkModeToggle }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>Dashboard Overview</h1>
        </div>
        
        <div className="header-right">
          <div className="dark-mode-toggle">
            <span>Dark Mode</span>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={darkMode} 
                onChange={onDarkModeToggle} 
              />
              <span className="slider"></span>
            </label>
          </div>
          
          <div className="user-profile">
            <i className="bx bx-user-circle"></i>
            <span>Admin</span>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .header {
          background: var(--card-bg);
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 30px;
          box-shadow: var(--shadow);
        }
        
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .header-left h1 {
          color: var(--text-color);
          font-size: 1.8rem;
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .dark-mode-toggle {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-color);
        }
        
        .user-profile {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-color);
          padding: 8px 16px;
          border-radius: 8px;
          background: var(--bg-color);
        }
        
        .user-profile i {
          font-size: 1.5rem;
        }
        
        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;