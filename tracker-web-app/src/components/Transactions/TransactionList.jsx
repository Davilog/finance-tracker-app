import React, { useState } from 'react';
import { Edit, Trash2, Filter } from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';

function TransactionList() {
  const { transactions, categories, dispatch } = useFinance();
  const [filter, setFilter] = useState('all');
  const [editingTransaction, setEditingTransaction] = useState(null);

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
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDelete = (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: transactionId });
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'all') return true;
    return transaction.type === filter;
  });

  return (
    <div className="transaction-list">
      <div className="list-header">
        <div className="filter-controls">
          <Filter size={16} />
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Transactions</option>
            <option value="income">Income Only</option>
            <option value="expense">Expenses Only</option>
          </select>
        </div>
        <div className="transaction-count">
          {filteredTransactions.length} transactions
        </div>
      </div>

      <div className="transactions-container">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <p>No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map(transaction => {
            const category = getCategoryInfo(transaction.category);
            return (
              <div key={transaction.id} className="transaction-row">
                <div className="transaction-info">
                  <div 
                    className="category-dot"
                    style={{ backgroundColor: category.color }}
                  />
                  <div className="transaction-details">
                    <h4 className="transaction-description">{transaction.description}</h4>
                    <div className="transaction-meta">
                      <span className="category-name">{category.name}</span>
                      <span className="transaction-date">{formatDate(transaction.date)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="transaction-amount">
                  <span className={`amount ${transaction.type}`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatAmount(transaction.amount)}
                  </span>
                </div>
                
                <div className="transaction-actions">
                  <button 
                    className="action-btn edit"
                    onClick={() => setEditingTransaction(transaction)}
                    title="Edit transaction"
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    className="action-btn delete"
                    onClick={() => handleDelete(transaction.id)}
                    title="Delete transaction"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <style jsx>{`
        .transaction-list {
          background: var(--surface-color);
          border-radius: 12px;
          border: 1px solid var(--border-color);
          overflow: hidden;
        }

        .list-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          background: var(--background-color);
        }

        .filter-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .filter-select {
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 0.5rem;
          font-size: 0.875rem;
          background: var(--surface-color);
        }

        .transaction-count {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .transactions-container {
          max-height: 600px;
          overflow-y: auto;
        }

        .transaction-row {
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
          transition: background-color 0.2s ease;
        }

        .transaction-row:hover {
          background: var(--background-color);
        }

        .transaction-row:last-child {
          border-bottom: none;
        }

        .transaction-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
        }

        .category-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .transaction-details {
          flex: 1;
          min-width: 0;
        }

        .transaction-description {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-primary);
          margin: 0 0 0.25rem 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .transaction-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .transaction-amount {
          margin-right: 1rem;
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

        .transaction-actions {
          display: flex;
          gap: 0.25rem;
        }

        .action-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 6px;
          color: var(--text-secondary);
          transition: all 0.2s ease;
        }

        .action-btn:hover {
          background: var(--background-color);
        }

        .action-btn.edit:hover {
          color: var(--primary-color);
        }

        .action-btn.delete:hover {
          color: var(--danger-color);
        }

        .empty-state {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 200px;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .list-header {
            flex-direction: column;
            gap: 1rem;
            align-items: stretch;
          }

          .transaction-row {
            padding: 0.75rem 1rem;
          }

          .transaction-meta {
            flex-direction: column;
            gap: 0.25rem;
          }

          .transaction-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}

export default TransactionList;