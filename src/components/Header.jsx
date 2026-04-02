import { Moon, Sun, Bell, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useFinance } from '../context/FinanceContext';

export default function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { role, setRole } = useFinance();

  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Dashboard Overview</h2>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '0.25rem', border: '1px solid var(--border-color)' }}>
          <button
            onClick={() => setRole('viewer')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              fontWeight: '600',
              backgroundColor: role === 'viewer' ? 'var(--accent-primary)' : 'transparent',
              color: role === 'viewer' ? '#ffffff' : 'var(--text-secondary)',
              boxShadow: role === 'viewer' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.2s',
            }}
          >
            Viewer
          </button>
          <button
            onClick={() => setRole('admin')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              fontWeight: '600',
              backgroundColor: role === 'admin' ? 'var(--accent-primary)' : 'transparent',
              color: role === 'admin' ? '#ffffff' : 'var(--text-secondary)',
              boxShadow: role === 'admin' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.2s'
            }}
          >
            Admin
          </button>
        </div>

        <button onClick={toggleTheme} className="btn btn-outline" style={{ padding: '0.5rem' }} aria-label="Toggle Theme">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className="btn btn-outline" style={{ padding: '0.5rem' }} aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <User size={20} />
        </div>
      </div>
    </header>
  );
}
