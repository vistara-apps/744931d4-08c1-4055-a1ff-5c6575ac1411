'use client';

import { ReactNode } from 'react';
import { Package, User, Plus, List, Truck } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
  currentView?: string;
  onViewChange?: (view: string) => void;
}

export function AppShell({ children, currentView = 'marketplace', onViewChange }: AppShellProps) {
  const navItems = [
    { id: 'marketplace', label: 'Marketplace', icon: List },
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'deliveries', label: 'My Deliveries', icon: Truck },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      {/* Header */}
      <header className="glass-card mx-4 mt-4 p-4 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">BaseDeliver</h1>
              <p className="text-sm text-blue-200">Decentralized deliveries</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-card mx-4 mb-4 rounded-lg">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange?.(item.id)}
                className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-500 bg-opacity-20 text-blue-300' 
                    : 'text-white text-opacity-60 hover:text-opacity-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom padding to account for fixed nav */}
      <div className="h-20"></div>
    </div>
  );
}
