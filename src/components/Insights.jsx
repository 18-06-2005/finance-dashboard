import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Lightbulb, TrendingDown, TrendingUp, AlertCircle } from 'lucide-react';

export default function Insights() {
  const { transactions, balance } = useFinance();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];
    
    const messages = [];

    // 1. Highest spending category
    const expenses = transactions.filter(t => t.type === 'expense');
    if (expenses.length > 0) {
      const categoryMap = {};
      expenses.forEach(t => {
        const amt = Math.abs(Number(t.amount));
        categoryMap[t.category] = (categoryMap[t.category] || 0) + amt;
      });
      const topCategory = Object.keys(categoryMap).reduce((a, b) => categoryMap[a] > categoryMap[b] ? a : b);
      messages.push({
        icon: <TrendingDown size={20} color="var(--danger)" />,
        title: 'Highest Spending Category',
        desc: `You've spent the most on ${topCategory} ($${categoryMap[topCategory].toFixed(2)}). Consider reviewing your budget here.`
      });
    }

    // 2. Savings rate or Balance note
    const incomes = transactions.filter(t => t.type === 'income');
    const totalIncome = incomes.reduce((sum, t) => sum + Number(t.amount), 0);
    const totalExpense = expenses.reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);
    
    if (totalIncome > 0) {
      const savingsRate = ((totalIncome - totalExpense) / totalIncome) * 100;
      if (savingsRate > 20) {
        messages.push({
          icon: <TrendingUp size={20} color="var(--success)" />,
          title: 'Great Savings Rate!',
          desc: `You are saving ${savingsRate.toFixed(1)}% of your income. Keep up the great work!`
        });
      } else if (savingsRate < 5 && savingsRate > 0) {
        messages.push({
          icon: <AlertCircle size={20} color="var(--warning)" />,
          title: 'Low Savings Rate',
          desc: `You are only saving ${savingsRate.toFixed(1)}% of your income. Try to cut down on discretionary spending.`
        });
      } else if (savingsRate <= 0) {
        messages.push({
          icon: <AlertCircle size={20} color="var(--danger)" />,
          title: 'Negative Cash Flow',
          desc: `You are spending more than you earn! Please review your expenses.`
        });
      }
    }

    // 3. General tip
    messages.push({
      icon: <Lightbulb size={20} color="var(--accent-primary)" />,
      title: 'Did you know?',
      desc: 'Tracking your daily expenses is proven to reduce unwanted spending by up to 15%.'
    });

    return messages.slice(0, 3);
  }, [transactions]);

  if (transactions.length === 0) return null;

  return (
    <div className="card" style={{ marginTop: '1.5rem' }}>
      <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Lightbulb size={20} color="var(--warning)" /> AI Data Insights
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {insights.map((insight, i) => (
          <div key={i} style={{ display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ padding: '0.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '50%', height: 'fit-content' }}>
              {insight.icon}
            </div>
            <div>
              <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{insight.title}</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{insight.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
