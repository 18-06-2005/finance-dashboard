import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import TransactionList from './components/TransactionList';
import Insights from './components/Insights';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { ThemeProvider } from './context/ThemeContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const { role } = useFinance();

  const renderContent = () => {
    switch (activeTab) {
      case 'Transactions':
        return <TransactionList />;
      case 'Analytics':
        return (
          <>
            <Charts />
            <Insights />
          </>
        );
      case 'Dashboard':
      default:
        return (
          <>
            <SummaryCards />
            <Insights />
            <Charts />
            <TransactionList />
          </>
        );
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <Header />
        
        {role === 'admin' && (
          <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', borderBottom: '1px solid var(--accent-primary)', padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ backgroundColor: 'var(--accent-primary)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                Admin Mode Active
              </div>
              <p style={{ color: 'var(--accent-primary)', fontWeight: '600', fontSize: '0.875rem' }}>Full write permissions granted. You can now Add, Edit, and Delete transactions below.</p>
            </div>
          </div>
        )}

        <div className="dashboard">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <FinanceProvider>
        <AppContent />
      </FinanceProvider>
    </ThemeProvider>
  );
}

export default App;
