# Finance Tracker App

A modern, responsive personal finance tracking application built with React. Track your income, expenses, budgets, and get insights into your financial health.

## Features

✅ **Dashboard Overview**
- Real-time financial statistics
- Income vs Expenses tracking
- Current balance display
- Visual expense breakdown by category

✅ **Transaction Management**
- Add income and expense transactions
- Categorize transactions
- Edit and delete transactions
- Recent transactions view

✅ **Budget Tracking**
- Create monthly budgets by category
- Track spending against budgets
- Visual progress indicators

✅ **Responsive Design**
- Mobile-first approach
- Works on all device sizes
- Touch-friendly interface

✅ **Data Persistence**
- Local storage for data persistence
- No data loss between sessions

## Technology Stack

- **Frontend**: React 18
- **Charts**: Recharts
- **Icons**: Lucide React
- **Styling**: Custom CSS with CSS Variables
- **Build Tool**: Vite
- **Data Storage**: Local Storage

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd tracker-web-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:5173
   ```

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## How to Use

### Adding Transactions

1. Click the "Add Transaction" button on the Dashboard or Transactions page
2. Select transaction type (Income or Expense)
3. Enter the amount, description, category, and date
4. Click "Add Transaction" to save

### Viewing Financial Overview

- The Dashboard shows your current financial status
- View total income, expenses, and balance
- See expense breakdown by category in the pie chart
- Check recent transactions

### Managing Categories

The app comes with pre-defined categories:

**Expense Categories:**
- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare

**Income Categories:**
- Salary
- Freelance
- Investment

### Data Storage

All your financial data is stored locally in your browser. Your data will persist between sessions but won't be shared across different browsers or devices.

## Project Structure

```
src/
├── components/
│   ├── Dashboard/          # Dashboard components
│   ├── Layout/            # Header, Sidebar components
│   ├── Transactions/      # Transaction management
│   ├── Budget/           # Budget components
│   └── UI/               # Reusable UI components
├── contexts/             # React Context for state management
├── data/                # Sample data and utilities
├── utils/               # Helper functions
└── App.jsx              # Main application component
```

## Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: Full sidebar navigation, multi-column layouts
- **Tablet**: Collapsible sidebar, responsive grids
- **Mobile**: Hidden sidebar with overlay, single-column layouts

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

- Backend integration for data synchronization
- User authentication and profiles
- Export data to CSV/PDF
- Advanced reporting and analytics
- Budget alerts and notifications
- Multiple currency support
- Dark/Light theme toggle

## Contributing

This is a personal finance tracker built for demonstration purposes. Feel free to fork and customize for your needs.

## License

This project is open source and available under the MIT License.