import React, { createContext, useContext, useReducer, useEffect } from 'react';

const FinanceContext = createContext();

// Initial state
const initialState = {
  transactions: [
    {
      id: '1',
      type: 'income',
      amount: 5000,
      description: 'Monthly Salary',
      category: 'salary',
      date: new Date().toISOString().split('T')[0]
    },
    {
      id: '2',
      type: 'expense',
      amount: 1200,
      description: 'Rent Payment',
      category: 'bills',
      date: new Date(Date.now() - 86400000).toISOString().split('T')[0]
    },
    {
      id: '3',
      type: 'expense',
      amount: 350,
      description: 'Grocery Shopping',
      category: 'food',
      date: new Date(Date.now() - 172800000).toISOString().split('T')[0]
    },
    {
      id: '4',
      type: 'expense',
      amount: 80,
      description: 'Gas Station',
      category: 'transport',
      date: new Date(Date.now() - 259200000).toISOString().split('T')[0]
    },
    {
      id: '5',
      type: 'income',
      amount: 800,
      description: 'Freelance Project',
      category: 'freelance',
      date: new Date(Date.now() - 345600000).toISOString().split('T')[0]
    }
  ],
  budgets: [
    {
      id: '1',
      category: 'food',
      amount: 500,
      period: 'monthly'
    },
    {
      id: '2',
      category: 'transport',
      amount: 200,
      period: 'monthly'
    }
  ],
  categories: [
    { id: 'food', name: 'Food & Dining', color: '#ef4444', type: 'expense' },
    { id: 'transport', name: 'Transportation', color: '#f59e0b', type: 'expense' },
    { id: 'shopping', name: 'Shopping', color: '#8b5cf6', type: 'expense' },
    { id: 'entertainment', name: 'Entertainment', color: '#06b6d4', type: 'expense' },
    { id: 'bills', name: 'Bills & Utilities', color: '#dc2626', type: 'expense' },
    { id: 'healthcare', name: 'Healthcare', color: '#059669', type: 'expense' },
    { id: 'salary', name: 'Salary', color: '#10b981', type: 'income' },
    { id: 'freelance', name: 'Freelance', color: '#3b82f6', type: 'income' },
    { id: 'investment', name: 'Investment', color: '#6366f1', type: 'income' },
    { id: 'other', name: 'Other', color: '#6b7280', type: 'both' }
  ],
  currentView: 'dashboard'
};

// Reducer function
function financeReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    
    case 'ADD_TRANSACTION':
      const newTransaction = {
        ...action.payload,
        id: Date.now().toString(),
        date: action.payload.date || new Date().toISOString().split('T')[0]
      };
      return {
        ...state,
        transactions: [newTransaction, ...state.transactions]
      };
    
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(transaction =>
          transaction.id === action.payload.id ? action.payload : transaction
        )
      };
    
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(transaction => transaction.id !== action.payload)
      };
    
    case 'ADD_BUDGET':
      const newBudget = {
        ...action.payload,
        id: Date.now().toString()
      };
      return {
        ...state,
        budgets: [...state.budgets, newBudget]
      };
    
    case 'UPDATE_BUDGET':
      return {
        ...state,
        budgets: state.budgets.map(budget =>
          budget.id === action.payload.id ? action.payload : budget
        )
      };
    
    case 'DELETE_BUDGET':
      return {
        ...state,
        budgets: state.budgets.filter(budget => budget.id !== action.payload)
      };
    
    case 'LOAD_DATA':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
}

// Provider component
export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('financeTrackerData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        // Only load if there's actual data, otherwise keep sample data
        if (parsedData.transactions && parsedData.transactions.length > 0) {
          dispatch({ type: 'LOAD_DATA', payload: parsedData });
        }
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    const dataToSave = {
      transactions: state.transactions,
      budgets: state.budgets
    };
    localStorage.setItem('financeTrackerData', JSON.stringify(dataToSave));
  }, [state.transactions, state.budgets]);

  // Helper functions
  const getTotalIncome = (period = 'all') => {
    return state.transactions
      .filter(t => t.type === 'income' && (period === 'all' || isInPeriod(t.date, period)))
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  };

  const getTotalExpenses = (period = 'all') => {
    return state.transactions
      .filter(t => t.type === 'expense' && (period === 'all' || isInPeriod(t.date, period)))
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
  };

  const getBalance = (period = 'all') => {
    return getTotalIncome(period) - getTotalExpenses(period);
  };

  const getExpensesByCategory = (period = 'all') => {
    const expenses = state.transactions.filter(t => 
      t.type === 'expense' && (period === 'all' || isInPeriod(t.date, period))
    );
    
    const categoryTotals = {};
    expenses.forEach(expense => {
      const category = state.categories.find(c => c.id === expense.category);
      const categoryName = category ? category.name : 'Other';
      categoryTotals[categoryName] = (categoryTotals[categoryName] || 0) + parseFloat(expense.amount);
    });
    
    return Object.entries(categoryTotals).map(([name, amount]) => ({
      name,
      amount,
      color: state.categories.find(c => c.name === name)?.color || '#6b7280'
    }));
  };

  const getBudgetProgress = () => {
    return state.budgets.map(budget => {
      const spent = state.transactions
        .filter(t => t.type === 'expense' && t.category === budget.category && isInCurrentMonth(t.date))
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
      
      return {
        ...budget,
        spent,
        remaining: budget.amount - spent,
        percentage: (spent / budget.amount) * 100
      };
    });
  };

  const isInPeriod = (date, period) => {
    const transactionDate = new Date(date);
    const now = new Date();
    
    switch (period) {
      case 'month':
        return transactionDate.getMonth() === now.getMonth() && 
               transactionDate.getFullYear() === now.getFullYear();
      case 'year':
        return transactionDate.getFullYear() === now.getFullYear();
      default:
        return true;
    }
  };

  const isInCurrentMonth = (date) => {
    const transactionDate = new Date(date);
    const now = new Date();
    return transactionDate.getMonth() === now.getMonth() && 
           transactionDate.getFullYear() === now.getFullYear();
  };

  const value = {
    ...state,
    dispatch,
    getTotalIncome,
    getTotalExpenses,
    getBalance,
    getExpensesByCategory,
    getBudgetProgress
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

// Custom hook to use the finance context
export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}