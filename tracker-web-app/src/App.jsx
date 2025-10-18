import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './contexts/FinanceContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import TransactionForm from './components/Transactions/TransactionForm';
import TransactionList from './components/Transactions/TransactionList';
import './App.css';

function AppContent() {
  const { currentView } = useFinance();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactionFormOpen, setTransactionFormOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return (
          <div>
            <div className="page-header">
              <h1 className="page-title">Transactions</h1>
              <button 
                className="btn btn-primary"
                onClick={() => setTransactionFormOpen(true)}
              >
                Add Transaction
              </button>
            </div>
            <TransactionList />
          </div>
        );
      case 'budgets':
        return (
          <div>
            <div className="page-header">
              <h1 className="page-title">Budgets</h1>
              <button className="btn btn-primary">
                Create Budget
              </button>
            </div>
            <div className="coming-soon">
              <p>Budget management coming soon...</p>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div>
            <h1 className="page-title">Reports</h1>
            <div className="coming-soon">
              <p>Financial reports coming soon...</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div>
            <h1 className="page-title">Settings</h1>
            <div className="coming-soon">
              <p>Settings panel coming soon...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Header onMenuToggle={toggleSidebar} />
      <div className="main-layout">
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
        <main className="main-content">
          {renderCurrentView()}
        </main>
      </div>
      
      <TransactionForm 
        isOpen={transactionFormOpen}
        onClose={() => setTransactionFormOpen(false)}
      />
      
      <style jsx>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        
        .page-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }
        
        .coming-soon {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 300px;
          background: var(--surface-color);
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }
        
        .coming-soon p {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }
        
        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 1rem;
            align-items: stretch;
          }
          
          .page-title {
            font-size: 1.75rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}

export default App
