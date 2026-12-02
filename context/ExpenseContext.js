import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadExpenses, saveExpenses } from '../storage/expensesStorage';

const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // 1. Al abrir la app: leer los movimientos guardados
  useEffect(() => {
    loadExpenses()
      .then((saved) => setExpenses(saved))
      .catch(() => setExpenses([]))
      .finally(() => setLoaded(true));
  }, []);

  // 2. Cada vez que cambia la lista: guardarla
  useEffect(() => {
    if (loaded) {
      saveExpenses(expenses);
    }
  }, [expenses, loaded]);

  const addExpense = (expense) => {
    setExpenses((prev) => [{ ...expense, id: Date.now().toString() }, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  return (
    <ExpenseContext.Provider value={{ expenses, loaded, addExpense, deleteExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  return useContext(ExpenseContext);
}