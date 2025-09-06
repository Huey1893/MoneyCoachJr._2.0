import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Check, Target, TrendingUp, Calendar, Coins } from 'lucide-react';
import { SavingGoal } from '../types';
import { useAppData } from '../hooks/useAppData';
import { formatAmount, getCurrencyByCode, getCurrencyInputPadding } from '../utils/currencies';
import ConfettiRain from './ConfettiRain';

interface GoalProgressProps {
  goal: SavingGoal;
  onAddMoney: (goalId: string, amount: number, note?: string) => void;
  onEditGoal: (goal: SavingGoal) => void;
  onDeleteGoal: (goalId: string) => void;
  onCompleteGoal: (goalId: string) => void;
}

export default function GoalProgress({ 
  goal, 
  onAddMoney, 
  onEditGoal, 
  onDeleteGoal, 
  onCompleteGoal 
}: GoalProgressProps) {
  const { appData } = useAppData();
  const currentCurrency = appData.parentSettings.currency;
  const currencySymbol = getCurrencyByCode(currentCurrency).symbol;

  const [showAddMoney, setShowAddMoney] = useState(false);
  const [addAmount, setAddAmount] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const isCompleted = goal.currentAmount >= goal.targetAmount;
  const remainingAmount = Math.max(goal.targetAmount - goal.currentAmount, 0);

  const quickAmounts = [5, 10, 20, 50];

  const handleAddMoney = () => {
    const amount = parseFloat(addAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount! 💰');
      return;
    }

    const newTotal = goal.currentAmount + amount;
    const wasCompleted = goal.currentAmount >= goal.targetAmount;
    const willBeCompleted = newTotal >= goal.targetAmount;

    onAddMoney(goal.id, amount, `Added ${formatAmount(amount, currentCurrency)} to goal`);
    
    // Show confetti if goal gets completed
    if (!wasCompleted && willBeCompleted) {
      setShowConfetti(true);
      setTimeout(() => {
        alert(`🎉 Congratulations! 🎉\n\nYou've reached your goal: ${goal.emoji} ${goal.title}!\n\nYou saved ${formatAmount(goal.targetAmount, currentCurrency)}! 🏆`);
      }, 1000);
    }

    setAddAmount('');
    setShowAddMoney(false);
  };

  const handleCompleteGoal = () => {
    const confirm = window.confirm(
      `🎉 Mark this goal as completed? 🎉\n\n${goal.emoji} ${goal.title}\n\nThis will move it to your completed goals! 🏆`
    );
    
    if (confirm) {
      onCompleteGoal(goal.id);
      setShowConfetti(true);
    }
  };

  const handleDeleteGoal = () => {
    const confirmMessage = goal.currentAmount > 0 
      ? `Delete this goal?\n\n${goal.emoji} ${goal.title}\n\nYou have ${formatAmount(goal.currentAmount, currentCurrency)} saved for this goal. This money will be returned to your balance.\n\nAre you sure? 🤔`
      : `Delete this goal?\n\n${goal.emoji} ${goal.title}\n\nAre you sure? 🤔`;
    
    const confirm = window.confirm(confirmMessage);
    
    if (confirm) {
      onDeleteGoal(goal.id);
    }
  };

  return (
    <>
      <ConfettiRain 
        isActive={showConfetti} 
        onComplete={() => setShowConfetti(false)} 
      />
      
      <div className="card-playful p-6 shadow-2xl hover:scale-105 transition-all duration-300">
        {/* Goal Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl animate-bounce-fun">{goal.emoji}</div>
            <div>
              <h3 className="text-xl font-logo text-logo truncate">{goal.title}</h3>
              <p className="text-sm text-gray-600 font-fun font-bold">
                {formatAmount(goal.currentAmount, currentCurrency)} of {formatAmount(goal.targetAmount, currentCurrency)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEditGoal(goal)}
              className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-full transition-colors"
              title="Edit goal"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDeleteGoal}
              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full transition-colors"
              title="Delete goal"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-logo text-gray-700">Progress</span>
            <span className="text-sm font-logo text-logo-primary">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="bg-gradient-money h-4 rounded-full transition-all duration-500 relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-shine"></div>
            </div>
          </div>
        </div>

        {/* Goal Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-green-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Coins className="w-4 h-4 text-green-600" />
              <span className="text-sm font-logo text-gray-700">Saved</span>
            </div>
            <div className="text-lg font-logo text-green-600">
              {formatAmount(goal.currentAmount, currentCurrency)}
            </div>
          </div>
          
          <div className="bg-blue-50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-logo text-gray-700">Remaining</span>
            </div>
            <div className="text-lg font-logo text-blue-600">
              {formatAmount(remainingAmount, currentCurrency)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {isCompleted ? (
            <button
              onClick={handleCompleteGoal}
              className="w-full py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-white rounded-xl font-logo text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5" />
                🎉 Goal Completed! Mark as Done 🏆
              </div>
            </button>
          ) : (
            <>
              {!showAddMoney ? (
                <button
                  onClick={() => setShowAddMoney(true)}
                  className="w-full py-3 bg-gradient-money hover:shadow-xl text-white rounded-xl font-logo text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add Money to Goal
                  </div>
                </button>
              ) : (
                <div className="space-y-3">
                  {/* Quick Amount Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {quickAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setAddAmount(amount.toString())}
                        className={`py-2 px-2 rounded-xl font-logo text-sm transition-all hover:scale-105 ${
                          addAmount === amount.toString()
                            ? 'bg-gradient-money text-white shadow-lg'
                            : 'bg-green-100 hover:bg-green-200 text-green-700'
                        }`}
                      >
                        {currencySymbol}{amount}
                      </button>
                    ))}
                  </div>
                  
                  {/* Custom Amount Input */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-logo">
                      {currencySymbol}
                    </span>
                    <input
                      type="number"
                      value={addAmount}
                      onChange={(e) => setAddAmount(e.target.value)}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      className={`w-full ${getCurrencyInputPadding(currentCurrency)} pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none font-logo`}
                    />
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setShowAddMoney(false);
                        setAddAmount('');
                      }}
                      className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-logo transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddMoney}
                      className="flex-1 py-2 bg-gradient-money hover:shadow-lg text-white rounded-xl font-logo transition-all transform hover:scale-105"
                    >
                      Add Money
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Goal Notes */}
        {goal.notes && goal.notes.length > 0 && (
          <div className="mt-4 p-3 bg-gray-50 rounded-xl">
            <h4 className="text-sm font-logo text-gray-700 mb-2">Recent Activity:</h4>
            <div className="space-y-1">
              {goal.notes.slice(-3).map((note, index) => (
                <p key={index} className="text-xs text-gray-600 font-fun">
                  • {note}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}