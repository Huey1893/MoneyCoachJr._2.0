import React, { useState } from 'react';
import { Plus, Gift, Check, Zap, Star } from 'lucide-react';
import { useAppData } from '../hooks/useAppData';
import { getCurrencyByCode, getCurrencyInputPadding } from '../utils/currencies';

interface AddMoneyFormProps {
  onAddMoney: (amount: number, note: string) => void;
}

export default function AddMoneyForm({ onAddMoney }: AddMoneyFormProps) {
  const { appData } = useAppData();
  
  if (!appData) {
    return <div>Loading...</div>;
  }
  
  const currentCurrency = appData.parentSettings.currency;
  const currencySymbol = getCurrencyByCode(currentCurrency).symbol;

  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const quickAmounts = [5, 10, 20, 50];
  const commonNotes = [
    'Weekly allowance 💰',
    'Chores completed 🧹',
    'Birthday money 🎂',
    'Good behavior 😇',
    'Found money 🔍',
    'Gift from family 🎁'
  ];

  const resetForm = () => {
    setAmount('');
    setNote('');
  };

  const handleQuickAmount = (quickAmount: number) => {
    setAmount(quickAmount.toString());
  };

  const handleQuickNote = (quickNote: string) => {
    setNote(quickNote);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid amount! 💰');
      return;
    }

    onAddMoney(numAmount, note || 'Money added');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      resetForm();
    }, 2000);
  };

  return (
    <div className="card-playful p-8 shadow-2xl">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gradient-fun rounded-full flex items-center justify-center animate-bounce-fun shadow-lg">
          <Gift className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-3xl font-logo text-logo">
          Add Money
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Quick Amount Buttons */}
        <div>
          <label className="block text-lg font-logo text-logo mb-4">
            Quick Amounts 🚀
          </label>
          <div className="grid grid-cols-4 gap-3">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                type="button"
                onClick={() => handleQuickAmount(quickAmount)}
                className={`py-3 px-3 rounded-2xl font-logo transition-all duration-300 hover:scale-110 shadow-lg ${
                  amount === quickAmount.toString()
                    ? 'bg-gradient-money text-white shadow-xl animate-bounce-fun'
                    : 'bg-logo-green/20 hover:bg-logo-green/30 text-logo-green hover:shadow-xl'
                }`}
              >
                {currencySymbol}{quickAmount}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div>
          <label className="block text-lg font-logo text-logo mb-4">
            Custom Amount 💵
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-logo-primary font-logo text-xl">
              {currencySymbol}
            </span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              max="9999.99"
              className={`w-full ${getCurrencyInputPadding(currentCurrency)} pr-4 py-4 text-xl font-logo border-3 border-logo-primary/30 rounded-2xl focus:border-logo-primary focus:outline-none transition-colors shadow-lg`}
              required
            />
          </div>
        </div>

        {/* Note Selection */}
        <div>
          <label className="block text-lg font-logo text-logo mb-4">
            Where did this money come from? 📝
          </label>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {commonNotes.map((commonNote) => (
              <button
                key={commonNote}
                type="button"
                onClick={() => handleQuickNote(commonNote)}
                className={`p-3 text-sm rounded-2xl font-fun font-bold transition-all duration-300 hover:scale-105 shadow-lg ${
                  note === commonNote
                    ? 'bg-gradient-fun text-white shadow-xl animate-wiggle'
                    : 'bg-logo-primary/20 hover:bg-logo-primary/30 text-logo-primary hover:shadow-xl'
                }`}
              >
                {commonNote}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value.slice(0, 100))}
            placeholder="Or write your own note..."
            maxLength={100}
            className="w-full p-4 text-lg font-fun font-bold border-3 border-logo-secondary/30 rounded-2xl focus:border-logo-secondary focus:outline-none transition-colors shadow-lg"
          />
          <div className="text-right text-sm text-gray-500 mt-2 font-fun font-bold">
            {note.length}/100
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
              Money Added! 🎉
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <Zap className="w-7 h-7 animate-bounce" />
              Add Money Now!
            </div>
          )}
          <div className="shine-effect absolute inset-0"></div>
        </button>
      </form>

      {/* Tips Card */}
      <div className="mt-6 p-5 bg-gradient-rainbow rounded-2xl text-white shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <Star className="w-6 h-6 animate-bounce-fun" />
          <p className="text-lg font-logo">Pro Tips!</p>
        </div>
        <ul className="space-y-2 font-fun font-bold">
          <li>💡 Add your weekly allowance here</li>
          <li>🏆 Record money from chores</li>
          <li>🎁 Don't forget gift money!</li>
        </ul>
      </div>
    </div>
  );
}