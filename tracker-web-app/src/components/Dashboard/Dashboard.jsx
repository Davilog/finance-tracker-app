import React, { useState } from 'react';
import { useFinance } from '../../contexts/FinanceContext';
import StatsCard from './StatsCard';
import ExpenseChart from './ExpenseChart';
import RecentTransactions from './RecentTransactions';
import QuickStart from '../UI/QuickStart';
import TransactionForm from '../Transactions/TransactionForm';

function Dashboard() {
  const { getTotalIncome, getTotalExpenses, getBalance, transactions } = useFinance();
  const [transactionFormOpen, setTransactionFormOpen] = useState(false);

  // Calculate current month data
  const monthlyIncome = getTotalIncome('month');
  const monthlyExpenses = getTotalExpenses('month');
  const currentBalance = getBalance('all');

  // Mock trend data (in a real app, this would be calculated from historical data)
  const incomeTrend = { direction: 'up', value: 12 };
  const expenseTrend = { direction: 'down', value: 8 };
  const balanceTrend = { direction: 'up', value: 15 };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome back! Here's your financial overview</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid grid grid-cols-3">
        <StatsCard
          title="Total Income"
          amount={monthlyIncome}
          type="income"
          trend={incomeTrend.direction}
          trendValue={incomeTrend.value}
        />
        <StatsCard
          title="Total Expenses"
          amount={monthlyExpenses}
          type="expense"
          trend={expenseTrend.direction}
          trendValue={expenseTrend.value}
        />
        <StatsCard
          title="Current Balance"
          amount={currentBalance}
          type="balance"
          trend={balanceTrend.direction}
          trendValue={balanceTrend.value}
        />
      </div>

      {/* Quick Start for new users */}
      {transactions.length === 0 && (
        <QuickStart onAddTransaction={() => setTransactionFormOpen(true)} />
      )}

      {/* Charts and Transactions */}
      <div className="dashboard-content grid grid-cols-2">
        <ExpenseChart />
        <RecentTransactions />
      </div>
      
      <TransactionForm 
        isOpen={transactionFormOpen}
        onClose={() => setTransactionFormOpen(false)}
      />

      <style jsx>{`
        .dashboard {
          padding: 0;
        }
        
        .dashboard-header {
          margin-bottom: 2rem;
        }
        
        .page-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        
        .page-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
          margin: 0;
        }
        
        .stats-grid {
          margin-bottom: 2rem;
        }
        
        .dashboard-content {
          gap: 1.5rem;
        }
        
        @media (max-width: 1024px) {
          .dashboard-content {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .page-title {
            font-size: 1.75rem;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }
        
        @media (max-width: 640px) {
          .dashboard-header {
            margin-bottom: 1.5rem;
          }
          
          .page-title {
            font-size: 1.5rem;
          }
          
          .page-subtitle {
            font-size: 0.875rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Dashboard;