'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatsCards from '../components/StatsCards';
import OrderAnalytics from '../components/OrderAnalytics';
import ProductInsights from '../components/ProductInsights';
import SalesChart from '../components/SalesChart';
import InventoryManagement from '../components/InventoryManagement';
import CustomerReviews from '../components/CustomerReviews';
import RecentActivities from '../components/RecentActivities';

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isClient, setIsClient] = useState(false);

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

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  if (!isClient) {
    return (
      <div className="dashboard-container">
        <div className="main-content">
          <div>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header darkMode={darkMode} onDarkModeToggle={toggleDarkMode} />
        
        <StatsCards />
        
        {/* First Row - Charts and Activities */}
        <div className="content-grid" style={{ marginBottom: '30px' }}>
          <SalesChart />
          <RecentActivities />
        </div>
        
        {/* Second Row - Orders and Products */}
        <div className="content-grid" style={{ marginBottom: '30px' }}>
          <OrderAnalytics />
          <ProductInsights />
        </div>
        
        {/* Third Row - Inventory and Reviews */}
        <div className="content-grid">
          <InventoryManagement />
          <CustomerReviews />
        </div>
      </div>
    </div>
  );
}