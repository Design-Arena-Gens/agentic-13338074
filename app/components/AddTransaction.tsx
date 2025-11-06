'use client';

import { useState } from 'react';
import { X, Calendar, Wallet as WalletIcon, Tag, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { mockWallets, mockCategories } from '../data/mockData';
import { Transaction, Category } from '../types';

interface AddTransactionProps {
  onClose: () => void;
}

export default function AddTransaction({ onClose }: AddTransactionProps) {
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [selectedWalletId, setSelectedWalletId] = useState(mockWallets[0].id);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [time, setTime] = useState(format(new Date(), 'HH:mm'));

  const availableCategories = mockCategories.filter(c => c.type === transactionType);
  const selectedCategory = availableCategories.find(c => c.id === selectedCategoryId);
  const subCategories = selectedCategory?.subcategories || [];

  const formatCurrency = (value: string) => {
    const number = value.replace(/\D/g, '');
    return new Intl.NumberFormat('vi-VN').format(Number(number));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setAmount(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      wallet_id: selectedWalletId,
      amount: Number(amount),
      category_id: selectedCategoryId,
      sub_category_id: selectedSubCategoryId || undefined,
      type: transactionType,
      date: `${date}T${time}:00`,
      description: description || undefined,
    };

    console.log('New transaction:', newTransaction);
    alert('Giao dịch đã được thêm thành công!');
    onClose();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Thêm Giao Dịch</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Transaction Type Toggle */}
        <div className="flex bg-white/20 backdrop-blur-sm rounded-xl p-1">
          <button
            type="button"
            onClick={() => {
              setTransactionType('expense');
              setSelectedCategoryId('');
              setSelectedSubCategoryId('');
            }}
            className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
              transactionType === 'expense'
                ? 'bg-white text-primary-700'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Chi Tiêu
          </button>
          <button
            type="button"
            onClick={() => {
              setTransactionType('income');
              setSelectedCategoryId('');
              setSelectedSubCategoryId('');
            }}
            className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
              transactionType === 'income'
                ? 'bg-white text-primary-700'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Thu Nhập
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Amount Input */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Số Tiền
          </label>
          <div className="flex items-baseline">
            <input
              type="text"
              value={formatCurrency(amount)}
              onChange={handleAmountChange}
              placeholder="0"
              className="text-4xl font-bold bg-transparent border-none outline-none w-full text-gray-800"
              required
            />
            <span className="text-2xl font-semibold text-gray-500 ml-2">₫</span>
          </div>
        </div>

        {/* Wallet Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <WalletIcon className="w-4 h-4" />
            Ví
          </label>
          <select
            value={selectedWalletId}
            onChange={(e) => setSelectedWalletId(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
            required
          >
            {mockWallets.map((wallet) => (
              <option key={wallet.id} value={wallet.id}>
                {wallet.name} - {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(wallet.balance)}
              </option>
            ))}
          </select>
        </div>

        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Danh Mục
          </label>
          <select
            value={selectedCategoryId}
            onChange={(e) => {
              setSelectedCategoryId(e.target.value);
              setSelectedSubCategoryId('');
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
            required
          >
            <option value="">Chọn danh mục</option>
            {availableCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.icon_path} {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sub-Category Selection */}
        {subCategories.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Danh Mục Con
            </label>
            <select
              value={selectedSubCategoryId}
              onChange={(e) => setSelectedSubCategoryId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
            >
              <option value="">Không chọn</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory.id} value={subCategory.id}>
                  {subCategory.icon_path} {subCategory.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Date and Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Ngày
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Giờ
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Ghi Chú
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Thêm ghi chú cho giao dịch..."
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-4 rounded-xl font-semibold text-white transition-colors ${
            transactionType === 'expense'
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-green-600 hover:bg-green-700'
          }`}
        >
          {transactionType === 'expense' ? 'Thêm Chi Tiêu' : 'Thêm Thu Nhập'}
        </button>
      </form>
    </div>
  );
}
