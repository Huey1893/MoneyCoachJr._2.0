import React, { useState, useEffect } from 'react';
import { Plus, X, Check, Target, Star, Zap } from 'lucide-react';
import { SavingGoal } from '../types';
import { useAppData } from '../hooks/useAppData';
import { getCurrencyByCode, getCurrencyInputPadding } from '../utils/currencies';

interface GoalFormProps {
  onAddGoal: (goal: Omit<SavingGoal, 'id'>) => void;
  onUpdateGoal: (goal: SavingGoal) => void;
  editingGoal?: SavingGoal | null;
  onCancelEdit: () => void;
}

export default function GoalForm({ 
  onAddGoal, 
  onUpdateGoal, 
  editingGoal, 
  onCancelEdit 
}: GoalFormProps) {
  const { appData } = useAppData();
  const currentCurrency = appData.parentSettings.currency;
  const currencySymbol = getCurrencyByCode(currentCurrency).symbol;

  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [emoji, setEmoji] = useState('🎯');
  const [showSuccess, setShowSuccess] = useState(false);

  const goalEmojis = ['🎯', '🏆', '⭐', '💎', '🚀', '🎮', '📱', '🎸', '🚲', '🎨', '📚', '🧸'];

  useEffect(() => {
    if (editingGoal) {
      setTitle(editingGoal.title);
      setTargetAmount(editingGoal.targetAmount.toString());
      setEmoji(editingGoal.emoji);
    }
  }, [editingGoal]);

  const resetForm = () => {
    setTitle('');
    setTargetAmount('');
    setEmoji('🎯');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const numAmount = parseFloat(targetAmount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid target amount! 💰');
      return;
    }

    if (!title.trim()) {
      alert('Please enter a goal title! 📝');
      return;
    }

    const goalData = {
      title: title.trim(),
      targetAmount: Math.round(numAmount * 100) / 100,
      currentAmount: editingGoal?.currentAmount || 0,
      createdDate: editingGoal?.createdDate || new Date(),
      emoji: emoji,
      completed: false,
      notes: editingGoal?.notes || []
    };

    if (editingGoal) {
      onUpdateGoal({
        ...editingGoal,
        ...goalData
      });
      onCancelEdit();
    } else {
      onAddGoal(goalData);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
      resetForm();
    }
  };

  const handleCancel = () => {
    if (editingGoal) {
      onCancelEdit();
      resetForm();
    }
  };

  return (
    <div className="card-playful p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-rainbow rounded-full flex items-center justify-center animate-bounce-fun shadow-lg">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-3xl font-logo text-logo">
            {editingGoal ? 'Edit Goal' : 'Create New Goal'}
          </h3>
        </div>
        {editingGoal && (
          <button
            onClick={handleCancel}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Goal Title */}
        <div>
          <label className="block text-lg font-logo text-logo mb-4">
            What's your goal? 🎯
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, 50))}
            placeholder="New bike, video game, toy..."
            maxLength={50}
            className="w-full p-4 text-xl font-fun font-bold border-3 border-logo-primary/30 rounded-2xl focus:border-logo-primary focus:outline-none transition-colors shadow-lg"
            required
          />
          <div className="text-right text-sm text-gray-500 mt-2 font-fun font-bold">
            {title.length}/50
          </div>
        </div>

        {/* Target Amount */}
        <div>
          <label className="block text-lg font-logo text-logo mb-4">
            How much do you need? 💰
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-logo-primary font-logo text-xl">
              {currencySymbol}
            </span>
            <input
              type="number"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0.01"
              max="9999.99"
              className={`w-full ${getCurrencyInputPadding(currentCurrency)} pr-4 py-4 text-xl font-logo border-3 border-logo-secondary/30 rounded-2xl focus:border-logo-secondary focus:outline-none transition-colors shadow-lg`}
              required
            />
          </div>
        </div>

        {/* Emoji Selection */}
        <div>
          <label className="block text-lg font-logo text-logo mb-4">
            Pick an emoji for your goal! ✨
          </label>
          <div className="grid grid-cols-6 gap-3">
            {goalEmojis.map((goalEmoji) => (
              <button
                key={goalEmoji}
                type="button"
                onClick={() => setEmoji(goalEmoji)}
                className={`p-3 text-3xl rounded-2xl transition-all duration-300 hover:scale-110 shadow-lg ${
                  emoji === goalEmoji
                    ? 'bg-gradient-rainbow text-white shadow-xl animate-bounce-fun'
                    : 'bg-white/50 hover:bg-white/70 hover:shadow-xl'
                }`}
              >
                {goalEmoji}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={showSuccess}
          className={`btn-playful w-full py-5 px-8 text-2xl shadow-2xl transition-all duration-300 ${
            showSuccess
              ? 'bg-gradient-money animate-bounce-fun'
              : 'hover:scale-105 hover:-translate-y-2 hover:shadow-3xl'
          }`}
        >
          {showSuccess ? (
            <div className="flex items-center justify-center gap-3">
              <Check className="w-7 h-7" />
              Goal Created! 🎉
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <Zap className="w-7 h-7 animate-bounce" />
              {editingGoal ? 'Update Goal' : 'Create Goal'}
            </div>
          )}
          <div className="shine-effect absolute inset-0"></div>
        </button>
      </form>

      {/* Tips Card */}
      <div className="mt-6 p-5 bg-gradient-rainbow rounded-2xl text-white shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <Star className="w-6 h-6 animate-bounce-fun" />
          <p className="text-lg font-logo">Goal Tips!</p>
        </div>
        <ul className="space-y-2 font-fun font-bold">
          <li>🎯 Be specific about what you want</li>
          <li>💰 Set a realistic target amount</li>
          <li>⭐ Pick an emoji that motivates you!</li>
        </ul>
      </div>
    </div>
  );
}