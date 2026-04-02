import { createContext, useContext, useState, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [role, setRole] = useState(() => {
    const savedRole = localStorage.getItem('finance_role');
    return savedRole ? savedRole : 'viewer';
  });
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
    localStorage.setItem('finance_role', role);
  }, [transactions, role]);

  const addTransaction = (transaction) => {
    setTransactions([{ ...transaction, id: Date.now().toString() }, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };
  
  const editTransaction = (updatedTransaction) => {
    setTransactions(transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  // Derived state
  const totalIncome = transactions.reduce((sum, t) => t.type === 'income' ? sum + Number(t.amount) : sum, 0);
  const totalExpense = transactions.reduce((sum, t) => t.type === 'expense' ? sum + Math.abs(Number(t.amount)) : sum, 0);
  const balance = totalIncome - totalExpense;

  return (
    <FinanceContext.Provider value={{
      role, setRole,
      transactions,
      addTransaction, deleteTransaction, editTransaction,
      totalIncome, totalExpense, balance
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
