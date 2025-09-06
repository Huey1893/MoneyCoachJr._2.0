import React from 'react';
import { TabType } from '../types';

interface BottomNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  console.log('BottomNavigation rendered with activeTab:', activeTab);
  
  const tabs = [
    {
      id: 'money' as TabType,
      label: 'My Money',
      emoji: '💰',
      gradient: 'bg-gradient-money'
    },
    {
      id: 'expenses' as TabType,
      label: 'Expenses',
      emoji: '📊',
      gradient: 'bg-gradient-fun'
    },
    {
      id: 'goals' as TabType,
      label: 'Goals',
      emoji: '🎯',
      gradient: 'bg-gradient-rainbow'
    }
  ];

  const handleTabClick = (tabId: TabType) => {
    console.log('Tab clicked:', tabId);
    onTabChange(tabId);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t-4 border-logo-primary shadow-2xl z-50">
      <div className="grid grid-cols-3 gap-2 p-4">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              type="button"
              className={`flex flex-col items-center gap-2 py-3 px-2 rounded-3xl transition-all duration-300 font-fun font-bold cursor-pointer ${
                isActive
                  ? `${tab.gradient} text-white shadow-xl scale-105`
                  : 'text-gray-600 hover:text-logo-primary hover:bg-logo-primary/10 hover:shadow-lg'
              }`}
            >
              <div className={`p-1 rounded-2xl transition-all duration-300 ${
                isActive ? 'bg-white/20' : 'hover:bg-logo-primary/20'
              }`}>
                <span className="text-2xl">{tab.emoji}</span>
              </div>
              <span className={`text-sm font-logo ${isActive ? 'text-white' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}