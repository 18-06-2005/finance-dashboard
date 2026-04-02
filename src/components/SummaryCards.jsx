import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export default function SummaryCards() {
  const { totalIncome, totalExpense, balance } = useFinance();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="summary-cards">
      <div className="card summary-card">
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Total Balance</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{formatCurrency(balance)}</h3>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--success)', fontWeight: '500' }}>
            <ArrowUpRight size={16} />
            +2.5% from last month
          </p>
        </div>
        <div className="summary-icon blue">
          <DollarSign size={24} />
        </div>
      </div>

      <div className="card summary-card">
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Total Income</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{formatCurrency(totalIncome)}</h3>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--success)', fontWeight: '500' }}>
            <ArrowUpRight size={16} />
            +5.2% from last month
          </p>
        </div>
        <div className="summary-icon green">
          <ArrowUpRight size={24} />
        </div>
      </div>

      <div className="card summary-card">
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>Total Expenses</p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>{formatCurrency(totalExpense)}</h3>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--danger)', fontWeight: '500' }}>
            <ArrowDownRight size={16} />
            +1.4% from last month
          </p>
        </div>
        <div className="summary-icon red">
          <ArrowDownRight size={24} />
        </div>
      </div>
    </div>
  );
}
