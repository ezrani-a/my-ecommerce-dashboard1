'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [settings, setSettings] = useState({
    storeName: 'My E-commerce Store',
    currency: 'USD',
    timezone: 'UTC-5',
    emailNotifications: true,
    lowStockAlerts: true,
    autoPublishReviews: false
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

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const saveSettings = () => {
    alert('Settings saved successfully!');
    // In a real app, you would send this to your backend
  };

  if (!isClient) return <div>Loading...</div>;

  return (
    <div className="dashboard-container">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header darkMode={darkMode} onDarkModeToggle={toggleDarkMode} />
        
        <div className="card">
          <h1>Store Settings</h1>
          
          <div className="settings-section">
            <h3>General Settings</h3>
            <div className="setting-group">
              <label>Store Name</label>
              <input 
                type="text" 
                value={settings.storeName}
                onChange={(e) => handleSettingChange('storeName', e.target.value)}
                className="setting-input"
              />
            </div>
            
            <div className="setting-group">
              <label>Currency</label>
              <select 
                value={settings.currency}
                onChange={(e) => handleSettingChange('currency', e.target.value)}
                className="setting-input"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="JPY">JPY (¥)</option>
              </select>
            </div>
            
            <div className="setting-group">
              <label>Timezone</label>
              <select 
                value={settings.timezone}
                onChange={(e) => handleSettingChange('timezone', e.target.value)}
                className="setting-input"
              >
                <option value="UTC-5">EST (UTC-5)</option>
                <option value="UTC-8">PST (UTC-8)</option>
                <option value="UTC+0">GMT (UTC+0)</option>
                <option value="UTC+1">CET (UTC+1)</option>
              </select>
            </div>
          </div>

          <div className="settings-section">
            <h3>Notification Settings</h3>
            <div className="toggle-settings">
              <div className="toggle-setting">
                <span>Email Notifications</span>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.emailNotifications}
                    onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="toggle-setting">
                <span>Low Stock Alerts</span>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.lowStockAlerts}
                    onChange={(e) => handleSettingChange('lowStockAlerts', e.target.checked)}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              
              <div className="toggle-setting">
                <span>Auto-publish Reviews</span>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.autoPublishReviews}
                    onChange={(e) => handleSettingChange('autoPublishReviews', e.target.checked)}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          </div>

          <button className="save-settings-btn" onClick={saveSettings}>
            Save Settings
          </button>
        </div>
      </div>

      <style jsx>{`
        .settings-section {
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-color);
        }
        
        .settings-section h3 {
          margin-bottom: 20px;
          color: var(--text-color);
        }
        
        .setting-group {
          margin-bottom: 15px;
        }
        
        .setting-group label {
          display: block;
          margin-bottom: 5px;
          color: var(--text-color);
          font-weight: 500;
        }
        
        .setting-input {
          width: 100%;
          max-width: 300px;
          padding: 10px;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          background: var(--bg-color);
          color: var(--text-color);
        }
        
        .toggle-settings {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        
        .toggle-setting {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 300px;
        }
        
        .toggle-setting span {
          color: var(--text-color);
        }
        
        .save-settings-btn {
          background: var(--primary-color);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.3s ease;
        }
        
        .save-settings-btn:hover {
          background: var(--secondary-color);
        }
      `}</style>
    </div>
  );
}