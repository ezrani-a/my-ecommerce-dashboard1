'use client';

import { useState } from 'react';

const SalesChart = () => {
  const [timeRange, setTimeRange] = useState('week');
  
  const salesData = {
    week: [65, 78, 90, 81, 56, 55, 40],
    month: [30, 45, 60, 51, 56, 55, 60, 65, 70, 75, 80, 85],
    year: [400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950]
  };

  const currentData = salesData[timeRange];
  const maxValue = Math.max(...currentData);

  return (
    <div className="card">
      <div className="chart-header">
        <h3>Sales Analytics</h3>
        <div className="chart-controls">
          <button 
            className={`time-btn ${timeRange === 'week' ? 'active' : ''}`}
            onClick={() => setTimeRange('week')}
          >
            Week
          </button>
          <button 
            className={`time-btn ${timeRange === 'month' ? 'active' : ''}`}
            onClick={() => setTimeRange('month')}
          >
            Month
          </button>
          <button 
            className={`time-btn ${timeRange === 'year' ? 'active' : ''}`}
            onClick={() => setTimeRange('year')}
          >
            Year
          </button>
        </div>
      </div>
      
      <div className="chart-container">
        <div className="chart-bars">
          {currentData.map((value, index) => (
            <div key={index} className="bar-container">
              <div 
                className="bar" 
                style={{ height: `${(value / maxValue) * 100}%` }}
              ></div>
              <span className="bar-label">
                {timeRange === 'week' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'][index] : 
                 timeRange === 'month' ? index + 1 : 
                 ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .chart-header h3 {
          color: var(--text-color);
        }
        
        .chart-controls {
          display: flex;
          gap: 10px;
        }
        
        .time-btn {
          padding: 6px 12px;
          border: 1px solid var(--border-color);
          background: var(--bg-color);
          color: var(--text-color);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .time-btn.active {
          background: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
        }
        
        .chart-container {
          height: 200px;
          display: flex;
          align-items: flex-end;
        }
        
        .chart-bars {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          width: 100%;
          height: 100%;
          gap: 8px;
        }
        
        .bar-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
          height: 100%;
        }
        
        .bar {
          background: linear-gradient(to top, var(--primary-color), var(--secondary-color));
          width: 100%;
          border-radius: 4px 4px 0 0;
          min-height: 20px;
          transition: height 0.3s ease;
        }
        
        .bar-label {
          margin-top: 8px;
          font-size: 0.8rem;
          color: var(--text-color);
          opacity: 0.7;
        }
      `}</style>
    </div>
  );
};

export default SalesChart;