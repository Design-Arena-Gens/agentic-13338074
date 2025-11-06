'use client';

import { useState } from 'react';
import { Wallet, Plus, TrendingUp, TrendingDown, List, PieChart, User } from 'lucide-react';
import WalletList from './components/WalletList';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import Statistics from './components/Statistics';
import Profile from './components/Profile';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'wallets' | 'transactions' | 'add' | 'statistics' | 'profile'>('wallets');

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Quản Lý Tài Chính</h1>
            <p className="text-sm text-primary-100 mt-1">Theo dõi chi tiêu của bạn</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'wallets' && <WalletList />}
        {activeTab === 'transactions' && <TransactionList />}
        {activeTab === 'add' && <AddTransaction onClose={() => setActiveTab('transactions')} />}
        {activeTab === 'statistics' && <Statistics />}
        {activeTab === 'profile' && <Profile />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center h-16">
          <button
            onClick={() => setActiveTab('wallets')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
              activeTab === 'wallets' ? 'text-primary-600' : 'text-gray-500'
            }`}
          >
            <Wallet className="w-6 h-6" />
            <span className="text-xs mt-1">Ví</span>
          </button>

          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
              activeTab === 'transactions' ? 'text-primary-600' : 'text-gray-500'
            }`}
          >
            <List className="w-6 h-6" />
            <span className="text-xs mt-1">Giao dịch</span>
          </button>

          <button
            onClick={() => setActiveTab('add')}
            className="flex items-center justify-center -mt-8 bg-primary-600 text-white rounded-full w-14 h-14 shadow-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-7 h-7" />
          </button>

          <button
            onClick={() => setActiveTab('statistics')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
              activeTab === 'statistics' ? 'text-primary-600' : 'text-gray-500'
            }`}
          >
            <PieChart className="w-6 h-6" />
            <span className="text-xs mt-1">Thống kê</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
              activeTab === 'profile' ? 'text-primary-600' : 'text-gray-500'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">Cá nhân</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
