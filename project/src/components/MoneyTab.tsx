import React from 'react';
import { Coins, Target, TrendingUp, Trophy, Star, Zap } from 'lucide-react';
import { useAppData } from '../hooks/useAppData';
import AddMoneyForm from './AddMoneyForm';
import { formatAmount } from '../utils/currencies';

export default function MoneyTab() {
  const { appData, updateAppData } = useAppData();
  const currentCurrency = appData.parentSettings.currency;

  const handleAddMoney = (amount: number, note: string) => {
    if (appData.user) {
      const updatedUser = {
        ...appData.user,
        totalMoney: appData.user.totalMoney + amount
      };

      updateAppData({
        ...appData,
        user: updatedUser
      });

      // Show success message
      alert(`🎉 Success! 🎉\n\n${formatAmount(amount, currentCurrency)} added to your balance!\n\n${note}`);
    }
  };

  // Calculate statistics
  const totalBalance = appData.user?.totalMoney || 0;
  const totalSaved = appData.savingGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const activeGoalsCount = appData.savingGoals.length;
  const completedGoalsCount = appData.completedGoals.length;
  const availableToSpend = totalBalance - totalSaved;

  return (
    <div className="min-h-screen bg-gradient-rainbow relative overflow-hidden">
      {/* Floating fun elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 text-6xl animate-float">💰</div>
        <div className="absolute bottom-40 left-10 text-5xl animate-bounce-fun" style={{ animationDelay: '1s' }}>⭐</div>
        <div className="absolute top-1/3 left-1/4 text-4xl animate-bounce" style={{ animationDelay: '2s' }}>💎</div>
        <div className="absolute top-2/3 right-1/3 text-3xl animate-float" style={{ animationDelay: '0.5s' }}>🎈</div>
        <div className="absolute bottom-1/3 right-1/4 text-5xl animate-bounce" style={{ animationDelay: '1.5s' }}>🚀</div>
      </div>
      
      <div className="relative z-10 p-6 pb-32">
        <div className="max-w-lg mx-auto space-y-8">
          {/* Header */}
          <div className="text-center card-playful p-8 shadow-2xl">
            <div className="text-6xl mb-6 animate-bounce-fun">💰</div>
            <h2 className="text-4xl font-logo text-logo mb-4">My Money</h2>
            <p className="text-xl text-gray-700 font-fun font-bold">
              Manage Your Finances! 🚀
            </p>
          </div>

          {/* Balance Overview */}
          <div className="card-playful p-8 shadow-2xl">
            <h3 className="text-2xl font-logo text-logo mb-6 text-center">Balance Overview</h3>
            
            {/* Main Balance */}
            <div className="text-center mb-6 p-6 bg-gradient-money text-white rounded-3xl shadow-xl">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Coins className="w-8 h-8" />
                <span className="text-lg font-logo">Total Balance</span>
              </div>
              <div className="text-5xl font-logo">
                {formatAmount(totalBalance, currentCurrency)}
              </div>
            </div>

            {/* Balance Breakdown */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 rounded-2xl p-4 shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-logo text-gray-700">Available to Spend</span>
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-2xl font-logo text-green-600">
                  {formatAmount(Math.max(availableToSpend, 0), currentCurrency)}
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-2xl p-4 shadow-lg hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-logo text-gray-700">Total Saved</span>
                  <Target className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-2xl font-logo text-blue-600">
                  {formatAmount(totalSaved, currentCurrency)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/20 rounded-2xl p-4 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-4 h-4 text-logo-purple" />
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

          {/* Add Money Form */}
          <AddMoneyForm onAddMoney={handleAddMoney} />

          {/* Quick Stats */}
          {(activeGoalsCount > 0 || completedGoalsCount > 0) && (
            <div className="card-playful p-6 shadow-2xl">
              <h3 className="text-2xl font-logo text-logo mb-4 text-center">Your Progress</h3>
              
              {activeGoalsCount > 0 && (
                <div className="mb-4 p-4 bg-yellow-50 rounded-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="w-6 h-6 text-yellow-600" />
                    <span className="font-logo text-yellow-700">Active Savings Goals</span>
                  </div>
                  <p className="text-gray-700 font-fun font-bold">
                    You have {activeGoalsCount} goal{activeGoalsCount !== 1 ? 's' : ''} in progress! 
                    Keep saving to reach your dreams! 🎯
                  </p>
                </div>
              )}

              {completedGoalsCount > 0 && (
                <div className="p-4 bg-green-50 rounded-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <Trophy className="w-6 h-6 text-green-600" />
                    <span className="font-logo text-green-700">Achievements</span>
                  </div>
                  <p className="text-gray-700 font-fun font-bold">
                    Amazing! You've completed {completedGoalsCount} goal{completedGoalsCount !== 1 ? 's' : ''}! 
                    You're a savings superstar! 🏆
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Getting Started */}
          {totalBalance === 0 && (
            <div className="card-playful p-8 shadow-2xl text-center">
              <div className="text-6xl mb-4 animate-bounce-fun">🌟</div>
              <h3 className="text-2xl font-logo text-logo mb-4">
                Ready to Start Your Money Journey?
              </h3>
              <p className="text-lg text-gray-700 font-fun font-bold mb-6">
                Add some money to your balance and start tracking your finances! 🚀
              </p>
              <div className="flex items-center justify-center gap-2 text-logo-primary">
                <Zap className="w-6 h-6" />
                <span className="font-logo text-lg">Use the form above to get started!</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}