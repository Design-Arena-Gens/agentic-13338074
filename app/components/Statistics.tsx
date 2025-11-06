'use client';

import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, subMonths } from 'date-fns';
import { vi } from 'date-fns/locale';
import { TrendingUp, TrendingDown, PieChart, BarChart3, Calendar } from 'lucide-react';
import { mockTransactions, mockCategories } from '../data/mockData';

export default function Statistics() {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [viewType, setViewType] = useState<'category' | 'daily'>('category');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const monthStart = startOfMonth(selectedMonth);
  const monthEnd = endOfMonth(selectedMonth);

  const monthlyTransactions = mockTransactions.filter((t) => {
    const tDate = new Date(t.date);
    return tDate >= monthStart && tDate <= monthEnd;
  });

  const totalIncome = monthlyTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = monthlyTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Category statistics
  const categoryStats = mockCategories
    .filter((c) => c.type === 'expense')
    .map((category) => {
      const categoryTotal = monthlyTransactions
        .filter((t) => t.category_id === category.id && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        category,
        total: categoryTotal,
        percentage: totalExpense > 0 ? (categoryTotal / totalExpense) * 100 : 0,
      };
    })
    .filter((stat) => stat.total > 0)
    .sort((a, b) => b.total - a.total);

  // Daily statistics
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const dailyStats = days.map((day) => {
    const dayTransactions = monthlyTransactions.filter(
      (t) => format(new Date(t.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd')
    );

    const income = dayTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = dayTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      date: day,
      income,
      expense,
      balance: income - expense,
    };
  });

  const maxDailyAmount = Math.max(
    ...dailyStats.map((d) => Math.max(d.income, d.expense)),
    1
  );

  const handlePreviousMonth = () => {
    setSelectedMonth(subMonths(selectedMonth, 1));
  };

  const handleNextMonth = () => {
    setSelectedMonth((prev) => {
      const next = new Date(prev);
      next.setMonth(next.getMonth() + 1);
      if (next > new Date()) return prev;
      return next;
    });
  };

  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500',
  ];

  return (
    <div className="p-4 space-y-4">
      {/* Month Selector */}
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            onClick={handlePreviousMonth}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            ←
          </button>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-600" />
            <span className="font-semibold text-lg">
              {format(selectedMonth, 'MMMM yyyy', { locale: vi })}
            </span>
          </div>
          <button
            onClick={handleNextMonth}
            disabled={selectedMonth >= startOfMonth(new Date())}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
          <TrendingUp className="w-5 h-5 mb-2 opacity-80" />
          <div className="text-xs opacity-90 mb-1">Thu</div>
          <div className="font-bold text-sm">
            {formatCurrency(totalIncome)}
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-4 text-white">
          <TrendingDown className="w-5 h-5 mb-2 opacity-80" />
          <div className="text-xs opacity-90 mb-1">Chi</div>
          <div className="font-bold text-sm">
            {formatCurrency(totalExpense)}
          </div>
        </div>

        <div
          className={`bg-gradient-to-br ${
            balance >= 0 ? 'from-blue-500 to-blue-600' : 'from-orange-500 to-orange-600'
          } rounded-xl p-4 text-white`}
        >
          <PieChart className="w-5 h-5 mb-2 opacity-80" />
          <div className="text-xs opacity-90 mb-1">Còn lại</div>
          <div className="font-bold text-sm">
            {formatCurrency(balance)}
          </div>
        </div>
      </div>

      {/* View Type Toggle */}
      <div className="flex bg-white rounded-xl p-1 shadow-sm">
        <button
          onClick={() => setViewType('category')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
            viewType === 'category'
              ? 'bg-primary-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <PieChart className="w-4 h-4" />
          Theo Danh Mục
        </button>
        <button
          onClick={() => setViewType('daily')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
            viewType === 'daily'
              ? 'bg-primary-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Theo Ngày
        </button>
      </div>

      {/* Category View */}
      {viewType === 'category' && (
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-800">Chi Tiêu Theo Danh Mục</h3>

          {categoryStats.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Không có dữ liệu chi tiêu
            </div>
          ) : (
            <div className="space-y-4">
              {categoryStats.map((stat, index) => (
                <div key={stat.category.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{stat.category.icon_path}</span>
                      <span className="font-medium text-gray-700">
                        {stat.category.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-800">
                        {formatCurrency(stat.total)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {stat.percentage.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${colors[index % colors.length]} h-2 rounded-full transition-all`}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Daily View */}
      {viewType === 'daily' && (
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-800">Chi Tiêu Theo Ngày</h3>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {dailyStats
              .filter((stat) => stat.income > 0 || stat.expense > 0)
              .reverse()
              .map((stat) => (
                <div key={stat.date.toISOString()} className="border-b border-gray-100 pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {format(stat.date, 'dd/MM/yyyy (EEE)', { locale: vi })}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        stat.balance >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {stat.balance >= 0 ? '+' : ''}
                      {formatCurrency(stat.balance)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {stat.income > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className="bg-green-500 h-6 flex items-center justify-end pr-2"
                            style={{ width: `${(stat.income / maxDailyAmount) * 100}%` }}
                          >
                            <span className="text-xs text-white font-medium">
                              +{formatCurrency(stat.income)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {stat.expense > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-100 rounded-full h-6 overflow-hidden">
                          <div
                            className="bg-red-500 h-6 flex items-center justify-end pr-2"
                            style={{ width: `${(stat.expense / maxDailyAmount) * 100}%` }}
                          >
                            <span className="text-xs text-white font-medium">
                              -{formatCurrency(stat.expense)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
