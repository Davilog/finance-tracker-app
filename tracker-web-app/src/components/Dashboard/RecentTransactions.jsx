import React from 'react';
import { ArrowUpRight, ArrowDownLeft, MoreHorizontal } from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';

function RecentTransactions() {
  const { transactions, categories } = useFinance();
  
  // Get the 5 most recent transactions
  const recentTransactions = transactions.slice(0, 5);

  const getCategoryInfo = (categoryId) => {
    return categories.find(cat => cat.id === categoryId) || { name: 'Other', color: '#6b7280' };
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  if (recentTransactions.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Transactions</h3>
        </div>
        <div className="empty-state">
          <p>No transactions yet</p>
          <p className="empty-subtitle">Add your first transaction to get started</p>
        </div>
        
        <style jsx>{`
          .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 200px;
            color: var(--text-secondary);
            text-align: center;
          }
          
          .empty-subtitle {
            font-size: 0.875rem;
            margin-top: 0.5rem;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Transactions</h3>
        <button className="view-all-btn">View All</button>
      </div>
      
      <div className="transactions-list">
        {recentTransactions.map((transaction) => {
          const category = getCategoryInfo(transaction.category);
          return (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-icon">
                <div 
                  className="category-indicator"
                  style={{ backgroundColor: category.color }}
                >
                  {transaction.type === 'income' ? (
                    <ArrowUpRight size={16} />
                  ) : (
                    <ArrowDownLeft size={16} />
                  )}
                </div>
              </div>
              
              <div className="transaction-details">
                <div className="transaction-main">
                  <h4 className="transaction-description">{transaction.description}</h4>
                  <p className="transaction-category">{category.name}</p>
                </div>
                <div className="transaction-meta">
                  <span className="transaction-date">{formatDate(transaction.date)}</span>
                </div>
              </div>
              
              <div className="transaction-amount">
                <span className={`amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatAmount(transaction.amount)}
                </span>
              </div>
              
              <button className="transaction-menu">
                <MoreHorizontal size={16} />
              </button>
            </div>
          );
        })}
      </div>
      
      <style jsx>{`
        .view-all-btn {
          background: none;
          border: none;
          color: var(--primary-color);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          transition: background-color 0.2s ease;
        }
        
        .view-all-btn:hover {
          background: rgba(37, 99, 235, 0.1);
        }
        
        .transactions-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .transaction-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          border-radius: 8px;
          transition: background-color 0.2s ease;
        }
        
        .transaction-item:hover {
          background: var(--background-color);
        }
        
        .transaction-icon {
          flex-shrink: 0;
        }
        
        .category-indicator {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        
        .transaction-details {
          flex: 1;
          min-width: 0;
        }
        
        .transaction-main {
          margin-bottom: 0.25rem;
        }
        
        .transaction-description {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-primary);
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .transaction-category {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin: 0;
        }
        
        .transaction-date {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
        
        .transaction-amount {
          flex-shrink: 0;
        }
        
        .amount {
          font-weight: 600;
          font-size: 0.875rem;
        }
        
        .amount.income {
          color: var(--secondary-color);
        }
        
        .amount.expense {
          color: var(--danger-color);
        }
        
        .transaction-menu {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 6px;
          color: var(--text-secondary);
          transition: all 0.2s ease;
          flex-shrink: 0;
        }
        
        .transaction-menu:hover {
          background: var(--background-color);
          color: var(--text-primary);
        }
        
        @media (max-width: 640px) {
          .transaction-item {
            gap: 0.75rem;
          }
          
          .category-indicator {
            width: 36px;
            height: 36px;
          }
          
          .transaction-description {
            font-size: 0.8125rem;
          }
        }
      `}</style>
    </div>
  );
}

export default RecentTransactions;