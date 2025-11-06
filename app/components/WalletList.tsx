'use client';

import { useState } from 'react';
import { Wallet as WalletIcon, Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import { mockWallets } from '../data/mockData';
import { Wallet } from '../types';

export default function WalletList() {
  const [wallets, setWallets] = useState<Wallet[]>(mockWallets);
  const [showBalances, setShowBalances] = useState(true);
  const [isAddingWallet, setIsAddingWallet] = useState(false);
  const [editingWallet, setEditingWallet] = useState<Wallet | null>(null);

  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const getWalletIcon = (type: string) => {
    switch (type) {
      case 'cash': return '💵';
      case 'bank': return '🏦';
      case 'credit': return '💳';
      case 'investment': return '📈';
      default: return '💰';
    }
  };

  const getWalletTypeName = (type: string) => {
    switch (type) {
      case 'cash': return 'Tiền mặt';
      case 'bank': return 'Ngân hàng';
      case 'credit': return 'Thẻ tín dụng';
      case 'investment': return 'Đầu tư';
      default: return 'Khác';
    }
  };

  const handleDeleteWallet = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa ví này?')) {
      setWallets(wallets.filter(w => w.id !== id));
    }
  };

  const WalletForm = ({ wallet, onSave, onCancel }: {
    wallet?: Wallet;
    onSave: (wallet: Wallet) => void;
    onCancel: () => void;
  }) => {
    const [formData, setFormData] = useState<Partial<Wallet>>(wallet || {
      name: '',
      balance: 0,
      type: 'cash',
      user_id: 'user1',
      id: Date.now().toString(),
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave(formData as Wallet);
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-6 w-full max-w-md">
          <h3 className="text-xl font-bold mb-4">
            {wallet ? 'Chỉnh Sửa Ví' : 'Thêm Ví Mới'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên Ví
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Ví tiền mặt"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Số Dư Ban Đầu
              </label>
              <input
                type="number"
                value={formData.balance}
                onChange={(e) => setFormData({ ...formData, balance: Number(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loại Ví
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="cash">Tiền mặt</option>
                <option value="bank">Ngân hàng</option>
                <option value="credit">Thẻ tín dụng</option>
                <option value="investment">Đầu tư</option>
              </select>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                {wallet ? 'Cập Nhật' : 'Thêm Mới'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4 space-y-4">
      {/* Total Balance Card */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm opacity-90">Tổng Tài Sản</span>
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            {showBalances ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
          </button>
        </div>
        <div className="text-3xl font-bold">
          {showBalances ? formatCurrency(totalBalance) : '••••••••'}
        </div>
        <div className="mt-4 text-sm opacity-90">
          {wallets.length} ví
        </div>
      </div>

      {/* Add Wallet Button */}
      <button
        onClick={() => setIsAddingWallet(true)}
        className="w-full bg-white border-2 border-dashed border-gray-300 rounded-xl p-4 text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        <span className="font-medium">Thêm Ví Mới</span>
      </button>

      {/* Wallet Cards */}
      <div className="space-y-3">
        {wallets.map((wallet) => (
          <div
            key={wallet.id}
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center text-2xl">
                  {getWalletIcon(wallet.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{wallet.name}</h3>
                  <p className="text-sm text-gray-500">{getWalletTypeName(wallet.type)}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-right mr-2">
                  <div className={`font-bold ${wallet.balance < 0 ? 'text-red-600' : 'text-gray-800'}`}>
                    {showBalances ? formatCurrency(wallet.balance) : '••••••'}
                  </div>
                </div>

                <button
                  onClick={() => setEditingWallet(wallet)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-gray-600" />
                </button>

                <button
                  onClick={() => handleDeleteWallet(wallet.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      {isAddingWallet && (
        <WalletForm
          onSave={(wallet) => {
            setWallets([...wallets, wallet]);
            setIsAddingWallet(false);
          }}
          onCancel={() => setIsAddingWallet(false)}
        />
      )}

      {editingWallet && (
        <WalletForm
          wallet={editingWallet}
          onSave={(updatedWallet) => {
            setWallets(wallets.map(w => w.id === updatedWallet.id ? updatedWallet : w));
            setEditingWallet(null);
          }}
          onCancel={() => setEditingWallet(null)}
        />
      )}
    </div>
  );
}
