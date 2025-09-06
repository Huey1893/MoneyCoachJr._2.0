import React, { useState } from 'react';
import { Target, Trophy, Star, Plus, Zap } from 'lucide-react';
import { useAppData } from '../hooks/useAppData';
import GoalForm from './GoalForm';
import GoalProgress from './GoalProgress';
import CompletedGoals from './CompletedGoals';
import { SavingGoal } from '../types';
import { formatAmount } from '../utils/currencies';

export default function GoalsTab() {
  const { appData, updateAppData } = useAppData();
  const currentCurrency = appData.parentSettings.currency;
  const [editingGoal, setEditingGoal] = useState<SavingGoal | null>(null);
  const [showGoalForm, setShowGoalForm] = useState(false);

  const handleAddGoal = (goalData: Omit<SavingGoal, 'id'>) => {
    const newGoal: SavingGoal = {
      ...goalData,
      id: `goal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };

    updateAppData({
      ...appData,
      savingGoals: [...appData.savingGoals, newGoal]
    });
    setShowGoalForm(false);
  };

  const handleUpdateGoal = (updatedGoal: SavingGoal) => {
    updateAppData({
      ...appData,
      savingGoals: appData.savingGoals.map(goal => 
        goal.id === updatedGoal.id ? updatedGoal : goal
      )
    });
    setEditingGoal(null);
    setShowGoalForm(false);
  };

  const handleDeleteGoal = (goalId: string) => {
    const goalToDelete = appData.savingGoals.find(goal => goal.id === goalId);
    if (goalToDelete && goalToDelete.currentAmount > 0) {
      // Return saved money to balance
      const updatedUser = appData.user ? {
        ...appData.user,
        totalMoney: appData.user.totalMoney + goalToDelete.currentAmount
      } : null;

      updateAppData({
        ...appData,
        user: updatedUser,
        savingGoals: appData.savingGoals.filter(goal => goal.id !== goalId)
      });
    } else {
      updateAppData({
        ...appData,
        savingGoals: appData.savingGoals.filter(goal => goal.id !== goalId)
      });
    }
  };

  const handleEditGoal = (goal: SavingGoal) => {
    setEditingGoal(goal);
    setShowGoalForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddMoney = (goalId: string, amount: number, note?: string) => {
    // Deduct from user balance if available
    if (appData.user && appData.user.totalMoney >= amount) {
      const updatedUser = {
        ...appData.user,
        totalMoney: appData.user.totalMoney - amount
      };

      const updatedGoals = appData.savingGoals.map(goal => 
        goal.id === goalId 
          ? { 
              ...goal, 
              currentAmount: goal.currentAmount + amount,
              notes: [...goal.notes, note || `Added ${formatAmount(amount, currentCurrency)}`]
            }
          : goal
      );

      updateAppData({
        ...appData,
        user: updatedUser,
        savingGoals: updatedGoals
      });
    } else {
      // Allow adding money even without sufficient balance (parent might have given money)
      const updatedGoals = appData.savingGoals.map(goal => 
        goal.id === goalId 
          ? { 
              ...goal, 
              currentAmount: goal.currentAmount + amount,
              notes: [...goal.notes, note || `Added ${formatAmount(amount, currentCurrency)}`]
            }
          : goal
      );

      updateAppData({
        ...appData,
        savingGoals: updatedGoals
      });
    }
  };

  const handleCompleteGoal = (goalId: string) => {
    const goalToComplete = appData.savingGoals.find(goal => goal.id === goalId);
    if (goalToComplete) {
      const completedGoal = {
        ...goalToComplete,
        completed: true,
        completedDate: new Date()
      };

      updateAppData({
        ...appData,
        savingGoals: appData.savingGoals.filter(goal => goal.id !== goalId),
        completedGoals: [...appData.completedGoals, completedGoal]
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingGoal(null);
    setShowGoalForm(false);
  };

  // Calculate statistics
  const totalTargetAmount = appData.savingGoals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalSavedAmount = appData.savingGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const activeGoalsCount = appData.savingGoals.length;
  const completedGoalsCount = appData.completedGoals.length;

  return (
    <div className="min-h-screen bg-gradient-rainbow relative overflow-hidden">
      {/* Floating fun elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 text-6xl animate-float">🎯</div>
        <div className="absolute bottom-40 left-10 text-5xl animate-bounce-fun" style={{ animationDelay: '1s' }}>⭐</div>
        <div className="absolute top-1/3 left-1/4 text-4xl animate-wiggle" style={{ animationDelay: '2s' }}>🏆</div>
        <div className="absolute top-2/3 right-1/3 text-3xl animate-float" style={{ animationDelay: '0.5s' }}>🎈</div>
        <div className="absolute bottom-1/3 right-1/4 text-5xl animate-bounce" style={{ animationDelay: '1.5s' }}>🚀</div>
      </div>
      
      <div className="relative z-10 p-6 pb-32">
        <div className="max-w-lg mx-auto space-y-8">
          {/* Header */}
          <div className="text-center card-playful p-8 shadow-2xl">
            <div className="text-6xl mb-6 animate-bounce-fun">🎯</div>
            <h2 className="text-4xl font-logo text-logo mb-4">My Goals</h2>
            <p className="text-xl text-gray-700 font-fun font-bold">
              Dream Big, Save Smart! 🚀
            </p>
          </div>

          {/* Goals Stats */}
          <div className="card-playful p-8 shadow-2xl">
            <h3 className="text-2xl font-logo text-logo mb-6 text-center">Goals Overview</h3>
          
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gradient-money text-white rounded-2xl p-4 shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-logo">Total Saved</span>
                  <Target className="w-4 h-4" />
                </div>
                <div className="text-2xl font-logo">{formatAmount(totalSavedAmount, currentCurrency)}</div>
              </div>
            
              <div className="bg-gradient-fun text-white rounded-2xl p-4 shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-logo">Target Amount</span>
                  <Star className="w-4 h-4" />
                </div>
                <div className="text-2xl font-logo">{formatAmount(totalTargetAmount, currentCurrency)}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/20 rounded-2xl p-4 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <Target className="w-4 h-4 text-logo-purple" />
                  <span className="text-sm font-logo text-gray-700">Active Goals</span>
                </div>
                <div className="text-xl font-logo text-logo-purple">{activeGoalsCount}</div>
              </div>

              <div className="bg-white/20 rounded-2xl p-4 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="w-4 h-4 text-logo-orange" />
                  <span className="text-sm font-logo text-gray-700">Completed</span>
                </div>
                <div className="text-xl font-logo text-logo-orange">{completedGoalsCount}</div>
              </div>
            </div>
          </div>

          {/* Add Goal Button */}
          {!showGoalForm && (
            <button
              onClick={() => setShowGoalForm(true)}
              className="btn-playful w-full py-5 px-8 text-2xl shadow-2xl hover:scale-105 hover:-translate-y-2 hover:shadow-3xl transition-all duration-300"
            >
              <div className="flex items-center justify-center gap-3">
                <Plus className="w-7 h-7 animate-bounce" />
                Create New Goal!
              </div>
              <div className="shine-effect absolute inset-0"></div>
            </button>
          )}

          {/* Goal Form */}
          {showGoalForm && (
            <GoalForm
              onAddGoal={handleAddGoal}
              onUpdateGoal={handleUpdateGoal}
              editingGoal={editingGoal}
              onCancelEdit={handleCancelEdit}
            />
          )}

          {/* Active Goals */}
          {appData.savingGoals.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-logo text-white text-center drop-shadow-2xl">
                Active Goals ({appData.savingGoals.length})
              </h3>
              {appData.savingGoals.map((goal) => (
                <GoalProgress
                  key={goal.id}
                  goal={goal}
                  onAddMoney={handleAddMoney}
                  onEditGoal={handleEditGoal}
                  onDeleteGoal={handleDeleteGoal}
                  onCompleteGoal={handleCompleteGoal}
                />
              ))}
            </div>
          )}

          {/* Completed Goals */}
          <CompletedGoals completedGoals={appData.completedGoals} />

          {/* No Goals Message */}
          {appData.savingGoals.length === 0 && !showGoalForm && (
            <div className="card-playful p-8 shadow-2xl text-center">
              <div className="text-6xl mb-4 animate-bounce-fun">🌟</div>
              <h3 className="text-2xl font-logo text-logo mb-4">
                Ready to Dream Big?
              </h3>
              <p className="text-lg text-gray-700 font-fun font-bold mb-6">
                Create your first savings goal and start your journey! 🚀
              </p>
              <button
                onClick={() => setShowGoalForm(true)}
                className="btn-playful px-8 py-4 text-xl shadow-xl hover:scale-110 transition-all duration-300"
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6" />
                  Let's Start!
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}