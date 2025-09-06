import React from 'react';
import { Coins, TrendingUp, Target, Sparkles, Star, Zap } from 'lucide-react';

interface LandingPageProps {
  onStartApp: () => void;
}

export default function LandingPage({ onStartApp }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-rainbow relative overflow-hidden">
      {/* Floating fun elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-bounce-fun">💰</div>
        <div className="absolute top-40 right-20 text-5xl animate-float" style={{ animationDelay: '1s' }}>🌟</div>
        <div className="absolute bottom-40 left-20 text-4xl animate-wiggle" style={{ animationDelay: '2s' }}>🎯</div>
        <div className="absolute top-60 left-1/3 text-3xl animate-bounce" style={{ animationDelay: '0.5s' }}>💎</div>
        <div className="absolute bottom-60 right-1/3 text-5xl animate-float" style={{ animationDelay: '1.5s' }}>🚀</div>
        <div className="absolute top-1/3 right-10 text-4xl animate-wiggle" style={{ animationDelay: '3s' }}>⭐</div>
      </div>
      
      {/* Header */}
      <header className="relative z-10 px-6 py-8">
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full shadow-2xl border-4 border-white/30 animate-bounce-fun">
            <img 
              src="/money-coach-jr-logo.png" 
              alt="MoneyCoach Jr Logo" 
              className="w-16 h-16 object-contain rounded-full p-1"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <Coins className="w-12 h-12 text-white hidden animate-rainbow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-logo text-white drop-shadow-2xl animate-bounce-fun">
            MoneyCoach Jr.
          </h1>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 py-4 text-center">
        <div className="max-w-lg mx-auto space-y-8">
          {/* Welcome Message */}
          <div className="space-y-6">
            <div className="text-8xl mb-6 animate-bounce-fun">
              💰🌈✨
            </div>
            <h2 className="text-5xl md:text-6xl font-logo text-white leading-tight drop-shadow-2xl">
              Your Money
              <span className="block text-logo-yellow drop-shadow-2xl animate-wiggle">Adventure Starts!</span>
            </h2>
            <p className="text-2xl text-white/95 leading-relaxed font-fun font-bold drop-shadow-lg">
              Learn, Save, and Achieve Your Dreams! 🌟
            </p>
          </div>

          {/* Features Preview */}
          <div className="grid grid-cols-1 gap-6 my-8">
            <div className="card-playful p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 hover:-translate-y-2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-money rounded-full flex items-center justify-center animate-bounce-fun shadow-lg">
                  <Coins className="w-8 h-8 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-logo text-logo text-2xl mb-2">Track My Money</h3>
                  <p className="text-gray-700 font-fun font-bold text-lg">Watch your savings grow! 📈</p>
                </div>
              </div>
            </div>

            <div className="card-playful p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 hover:-translate-y-2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-fun rounded-full flex items-center justify-center animate-wiggle shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-logo text-logo text-2xl mb-2">Smart Spending</h3>
                  <p className="text-gray-700 font-fun font-bold text-lg">Learn where your money goes! 🛍️</p>
                </div>
              </div>
            </div>

            <div className="card-playful p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 hover:-translate-y-2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-rainbow rounded-full flex items-center justify-center animate-float shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="font-logo text-logo text-2xl mb-2">Dream Goals</h3>
                  <p className="text-gray-700 font-fun font-bold text-lg">Save for what you love! 🎯</p>
                </div>
              </div>
            </div>
          </div>

          {/* Start Button */}
          <div className="space-y-6">
            <button
              onClick={onStartApp}
              className="btn-playful w-full py-6 px-8 text-3xl shadow-2xl hover:shadow-3xl transform hover:scale-110 hover:-translate-y-3 transition-all duration-300 relative overflow-hidden"
            >
              <div className="relative flex items-center justify-center gap-4">
                <Zap className="w-8 h-8 animate-bounce" />
                Let's Start the Fun!
                <Star className="w-8 h-8 animate-wiggle" />
              </div>
              <div className="shine-effect absolute inset-0"></div>
            </button>
            
            <p className="text-white/90 font-fun font-bold text-xl animate-bounce-fun">
              No signup needed - Jump right in! 🎉
            </p>
          </div>
        </div>
      </main>

      {/* Fun Footer */}
      <footer className="relative z-10 fixed bottom-0 left-0 right-0 p-6 text-center">
        <div className="text-4xl animate-bounce-fun">
          🌟💫⭐🎈🎊
        </div>
      </footer>
    </div>
  );
}