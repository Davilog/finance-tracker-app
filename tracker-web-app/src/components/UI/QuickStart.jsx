import React from 'react';
import { Zap, Plus } from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';

function QuickStart({ onAddTransaction }) {
  const { transactions } = useFinance();

  // Only show if there are no transactions
  if (transactions.length > 0) {
    return null;
  }

  return (
    <div className="quick-start-card">
      <div className="quick-start-content">
        <div className="quick-start-icon">
          <Zap size={32} />
        </div>
        <h3 className="quick-start-title">Welcome to Finance Tracker!</h3>
        <p className="quick-start-description">
          Start tracking your finances by adding your first transaction.
        </p>
        <button 
          className="btn btn-primary quick-start-btn"
          onClick={onAddTransaction}
        >
          <Plus size={16} />
          Add Your First Transaction
        </button>
      </div>
      
      <style jsx>{`
        .quick-start-card {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          color: white;
          margin-bottom: 2rem;
        }
        
        .quick-start-content {
          max-width: 400px;
          margin: 0 auto;
        }
        
        .quick-start-icon {
          width: 64px;
          height: 64px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }
        
        .quick-start-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        
        .quick-start-description {
          font-size: 1rem;
          opacity: 0.9;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        
        .quick-start-btn {
          background: white;
          color: var(--primary-color);
          font-weight: 600;
          padding: 0.875rem 2rem;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
        }
        
        .quick-start-btn:hover {
          background: rgba(255, 255, 255, 0.95);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }
        
        @media (max-width: 640px) {
          .quick-start-card {
            padding: 1.5rem;
          }
          
          .quick-start-title {
            font-size: 1.25rem;
          }
          
          .quick-start-description {
            font-size: 0.875rem;
          }
        }
      `}</style>
    </div>
  );
}

export default QuickStart;