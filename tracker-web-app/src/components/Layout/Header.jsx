import React from 'react';
import { Menu, Bell, User } from 'lucide-react';

function Header({ onMenuToggle }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <button 
            className="menu-toggle mobile-block"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
          <h1 className="app-title">Finance Tracker</h1>
        </div>
        
        <div className="header-right">
          <button className="header-btn" aria-label="Notifications">
            <Bell size={20} />
          </button>
          <button className="header-btn" aria-label="User profile">
            <User size={20} />
          </button>
        </div>
      </div>
      
      <style jsx>{`
        .header {
          background: var(--surface-color);
          border-bottom: 1px solid var(--border-color);
          padding: 1rem 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          color: var(--text-primary);
        }
        
        .menu-toggle:hover {
          background: var(--background-color);
        }
        
        .app-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-color);
        }
        
        .header-right {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .header-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.75rem;
          border-radius: 8px;
          color: var(--text-secondary);
          transition: all 0.2s ease;
        }
        
        .header-btn:hover {
          background: var(--background-color);
          color: var(--text-primary);
        }
        
        @media (max-width: 768px) {
          .header {
            padding: 1rem;
          }
          
          .menu-toggle {
            display: block;
          }
          
          .app-title {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </header>
  );
}

export default Header;