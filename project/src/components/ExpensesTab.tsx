import React, { useState } from 'react';
import { BarChart3, TrendingDown, Calendar, PieChart } from 'lucide-react';
import { useAppData } from '../hooks/useAppData';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import { Expense } from '../types';
import { formatAmount } from '../utils/currencies';

export default function ExpensesTab() {
  const { appData, updateAppData } = useAppData();
  const currentCurrency = appData.parentSettings.currency;
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleAddExpense = (expenseData: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expenseData,
      id: `expense-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };

    updateAppData({
      ...appData,
      expenses: [...appData.expenses, newExpense]
    });
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    updateAppData({
      ...appData,
      expenses: appData.expenses.map(expense => 
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    });
    setEditingExpense(null);
  };

  const handleDeleteExpense = (expenseId: string) => {
    updateAppData({
      ...appData,
      expenses: appData.expenses.filter(expense => expense.id !== expenseId)
    });
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    // Scroll to top to show the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  // Calculate statistics
  const totalExpenses = appData.expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const thisMonthExpenses = appData.expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    const now = new Date();
    return expenseDate.getMonth() === now.getMonth() && 
           expenseDate.getFullYear() === now.getFullYear();
  });
  const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Get unique categories
  const categories = [...new Set(appData.expenses.map(expense => expense.category))];

  return (
    <div className="min-h-screen bg-gradient-rainbow relative overflow-hidden">
      {/* Floating fun elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 text-6xl animate-float">📊</div>
        <div className="absolute bottom-40 left-10 text-5xl animate-bounce-fun" style={{ animationDelay: '1s' }}>💰</div>
        <div className="absolute top-1/3 left-1/4 text-4xl animate-wiggle" style={{ animationDelay: '2s' }}>📈</div>
        <div className="absolute top-2/3 right-1/3 text-3xl animate-float" style={{ animationDelay: '0.5s' }}>🎈</div>
        <div className="absolute bottom-1/3 right-1/4 text-5xl animate-bounce" style={{ animationDelay: '1.5s' }}>🚀</div>
      </div>
      
      <div className="relative z-10 p-6 pb-32">
        <div className="max-w-lg mx-auto space-y-8">
          {/* Header */}
          <div className="text-center card-playful p-8 shadow-2xl">
            <div className="text-6xl mb-6 animate-bounce-fun">📊</div>
            <h2 className="text-4xl font-logo text-logo mb-4">My Expenses</h2>
            <p className="text-xl text-gray-700 font-fun font-bold">
              Track Your Spending! 🚀
            </p>
          </div>

        {/* Header Stats */}
          <div className="card-playful p-8 shadow-2xl">
            <h3 className="text-2xl font-logo text-logo mb-6 text-center">Spending Overview</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gradient-money text-white rounded-2xl p-4 shadow-lg hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-logo">This Month</span>
                <Calendar className="w-4 h-4" />
              </div>
                <div className="text-2xl font-logo">{formatAmount(thisMonthTotal, currentCurrency)}</div>
            </div>
            
              <div className="bg-gradient-fun text-white rounded-2xl p-4 shadow-lg hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-logo">All Time</span>
                <TrendingDown className="w-4 h-4" />
              </div>
                <div className="text-2xl font-logo">{formatAmount(totalExpenses, currentCurrency)}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/20 rounded-2xl p-4 hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-2 mb-1">
                  <PieChart className="w-4 h-4 text-logo-purple" />
                  <span className="text-sm font-logo text-gray-700">Categories</span>
              </div>
                <div className="text-xl font-logo text-logo-purple">{categories.length}</div>
            </div>

              <div className="bg-white/20 rounded-2xl p-4 hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="w-4 h-4 text-logo-orange" />
                  <span className="text-sm font-logo text-gray-700">Entries</span>
              </div>
                <div className="text-xl font-logo text-logo-orange">{appData.expenses.length}</div>
            </div>
          </div>
        </div>

        {/* Expense Form */}
        <ExpenseForm
          onAddExpense={handleAddExpense}
          onUpdateExpense={handleUpdateExpense}
          editingExpense={editingExpense}
          onCancelEdit={handleCancelEdit}
        />

        {/* Expense List */}
        <ExpenseList
          expenses={appData.expenses}
          onEditExpense={handleEditExpense}
          onDeleteExpense={handleDeleteExpense}
        />
      </div>
      </div>
    </div>
  );
}