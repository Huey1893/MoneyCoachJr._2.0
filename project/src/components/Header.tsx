import React from 'react';
import { Coins, Settings } from 'lucide-react';
import { useAppData } from '../hooks/useAppData';

interface HeaderProps {
  onParentAccess: () => void;
}

export default function Header({ onParentAccess }: HeaderProps) {
  const { appData } = useAppData();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b-4 border-logo-primary shadow-xl">
      <div className="flex items-center justify-between p-4">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-16 h-16 bg-gradient-rainbow rounded-full shadow-2xl border-4 border-white/50">
            <img 
              src="/money-coach-jr-logo.png" 
              alt="MoneyCoach Jr Logo" 
              className="w-12 h-12 object-contain rounded-full"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <Coins className="w-8 h-8 text-white hidden" />
          </div>
          <div>
            <h1 className="text-2xl font-logo text-logo">
              MoneyCoach Jr.
            </h1>
            <p className="text-sm text-gray-600 font-fun font-bold">
              Hello, {appData.user?.name || 'Young Saver'}! 👋
            </p>
          </div>
        </div>

        {/* Parent Access Button */}
        <button
          onClick={onParentAccess}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-2xl font-logo shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <Settings className="w-4 h-4" />
          Parents
        </button>
      </div>
    </header>
  );
}