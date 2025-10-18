import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

function StatsCard({ title, amount, type, trend, trendValue }) {
  const getIcon = () => {
    switch (type) {
      case 'income':
        return <TrendingUp className="stats-icon income" size={24} />;
      case 'expense':
        return <TrendingDown className="stats-icon expense" size={24} />;
      default:
        return <DollarSign className="stats-icon balance" size={24} />;
    }
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getTrendColor = () => {
    if (type === 'expense') {
      return trend === 'up' ? 'trend-negative' : 'trend-positive';
    }
    return trend === 'up' ? 'trend-positive' : 'trend-negative';
  };

  return (
    <div className="stats-card card">
      <div className="stats-header">
        <div className="stats-info">
          <h3 className="stats-title">{title}</h3>
          <p className="stats-amount">{formatAmount(amount)}</p>
        </div>
        <div className="stats-icon-container">
          {getIcon()}
        </div>
      </div>
      
      {trendValue && (
        <div className="stats-trend">
          <span className={`trend-indicator ${getTrendColor()}`}>
            {trend === 'up' ? '↗' : '↘'} {Math.abs(trendValue)}%
          </span>
          <span className="trend-text">vs last month</span>
        </div>
      )}
      
      <style jsx>{`
        .stats-card {
          position: relative;
          overflow: hidden;
        }
        
        .stats-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        
        .stats-info {
          flex: 1;
        }
        
        .stats-title {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          font-weight: 500;
        }
        
        .stats-amount {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }
        
        .stats-icon-container {
          padding: 0.75rem;
          border-radius: 12px;
          background: var(--background-color);
        }
        
        .stats-icon.income {
          color: var(--secondary-color);
        }
        
        .stats-icon.expense {
          color: var(--danger-color);
        }
        
        .stats-icon.balance {
          color: var(--primary-color);
        }
        
        .stats-trend {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1rem;
        }
        
        .trend-indicator {
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
        }
        
        .trend-positive {
          color: var(--secondary-color);
          background: rgba(16, 185, 129, 0.1);
        }
        
        .trend-negative {
          color: var(--danger-color);
          background: rgba(239, 68, 68, 0.1);
        }
        
        .trend-text {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        @media (max-width: 640px) {
          .stats-amount {
            font-size: 1.5rem;
          }
          
          .stats-icon-container {
            padding: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}

export default StatsCard;