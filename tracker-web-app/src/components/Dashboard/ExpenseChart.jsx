import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useFinance } from '../../contexts/FinanceContext';

function ExpenseChart() {
  const { getExpensesByCategory } = useFinance();
  const data = getExpensesByCategory('month');

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{data.name}</p>
          <p className="tooltip-value">
            ${data.value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => {
    return (
      <div className="chart-legend">
        {payload.map((entry, index) => (
          <div key={index} className="legend-item">
            <div 
              className="legend-color" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="legend-text">{entry.value}</span>
            <span className="legend-amount">
              ${data.find(d => d.name === entry.value)?.amount.toLocaleString() || 0}
            </span>
          </div>
        ))}
      </div>
    );
  };

  if (!data || data.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Expenses by Category</h3>
        </div>
        <div className="empty-state">
          <p>No expense data available for this month</p>
        </div>
        
        <style jsx>{`
          .empty-state {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 300px;
            color: var(--text-secondary);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Expenses by Category</h3>
        <span className="period-label">This Month</span>
      </div>
      
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="amount"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        
        <CustomLegend payload={data.map(item => ({ value: item.name, color: item.color }))} />
      </div>
      
      <style jsx>{`
        .period-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          background: var(--background-color);
          padding: 0.25rem 0.75rem;
          border-radius: 6px;
        }
        
        .chart-container {
          position: relative;
        }
        
        .chart-tooltip {
          background: var(--surface-color);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 0.75rem;
          box-shadow: var(--shadow-lg);
        }
        
        .tooltip-label {
          font-weight: 500;
          color: var(--text-primary);
          margin: 0 0 0.25rem 0;
        }
        
        .tooltip-value {
          font-weight: 600;
          color: var(--primary-color);
          margin: 0;
        }
        
        .chart-legend {
          margin-top: 1.5rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 0.75rem;
        }
        
        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem;
          border-radius: 6px;
          background: var(--background-color);
        }
        
        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        
        .legend-text {
          flex: 1;
          font-size: 0.875rem;
          color: var(--text-primary);
        }
        
        .legend-amount {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
        }
        
        @media (max-width: 640px) {
          .chart-legend {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default ExpenseChart;