import React from 'react';
import { 
  LayoutDashboard, 
  ArrowUpDown, 
  Target, 
  BarChart3, 
  Settings,
  X
} from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';

function Sidebar({ isOpen, onClose }) {
  const { currentView, dispatch } = useFinance();

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowUpDown },
    { id: 'budgets', label: 'Budgets', icon: Target },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleNavClick = (viewId) => {
    dispatch({ type: 'SET_VIEW', payload: viewId });
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="mobile-overlay" onClick={onClose} />
      )}
      
      <aside className={`sidebar ${isOpen ? 'mobile-visible' : 'mobile-hidden'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">₹</div>
            <span className="logo-text">FinanceTracker</span>
          </div>
          <button 
            className="close-btn mobile-block"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {navigationItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">U</div>
            <div className="user-details">
              <div className="user-name">User</div>
              <div className="user-email">user@example.com</div>
            </div>
          </div>
        </div>
      </aside>
      
      <style jsx>{`
        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          display: none;
        }
        
        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 1.5rem;
          margin-bottom: 2rem;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .logo-icon {
          width: 40px;
          height: 40px;
          background: var(--primary-color);
          color: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.25rem;
        }
        
        .logo-text {
          font-weight: 700;
          font-size: 1.125rem;
          color: var(--text-primary);
        }
        
        .close-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          color: var(--text-secondary);
        }
        
        .close-btn:hover {
          background: var(--background-color);
          color: var(--text-primary);
        }
        
        .sidebar-nav {
          flex: 1;
          padding: 0 1rem;
        }
        
        .nav-item {
          width: 100%;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }
        
        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--border-color);
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          background: var(--secondary-color);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }
        
        .user-details {
          flex: 1;
        }
        
        .user-name {
          font-weight: 500;
          color: var(--text-primary);
          font-size: 0.875rem;
        }
        
        .user-email {
          color: var(--text-secondary);
          font-size: 0.75rem;
        }
        
        @media (max-width: 768px) {
          .mobile-overlay {
            display: block;
          }
          
          .close-btn {
            display: block;
          }
        }
      `}</style>
    </>
  );
}

export default Sidebar;