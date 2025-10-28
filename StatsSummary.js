import React from 'react';
import './StatsSummary.css';

const StatsSummary = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="stats-summary">
      <div className="stat-card">
        <div className="stat-icon">📚</div>
        <div className="stat-info">
          <div className="stat-value">{stats.totalBooks}</div>
          <div className="stat-label">Total Books</div>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon">⚠️</div>
        <div className="stat-info">
          <div className="stat-value">{stats.outOfStockBooks}</div>
          <div className="stat-label">Out of Stock</div>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon">💰</div>
        <div className="stat-info">
          <div className="stat-value">${stats.totalValue?.toFixed(2)}</div>
          <div className="stat-label">Total Inventory Value</div>
        </div>
      </div>
    </div>
  );
};

export default StatsSummary;