import { Wallet, Category, Transaction } from '../types';

export const mockWallets: Wallet[] = [
  {
    id: '1',
    user_id: 'user1',
    name: 'Ví Tiền Mặt',
    balance: 5250000,
    type: 'cash',
  },
  {
    id: '2',
    user_id: 'user1',
    name: 'Tài Khoản Ngân Hàng',
    balance: 25000000,
    type: 'bank',
  },
  {
    id: '3',
    user_id: 'user1',
    name: 'Thẻ Tín Dụng',
    balance: -1500000,
    type: 'credit',
  },
  {
    id: '4',
    user_id: 'user1',
    name: 'Tài Khoản Đầu Tư',
    balance: 50000000,
    type: 'investment',
  },
];

export const mockCategories: Category[] = [
  {
    id: 'c1',
    name: 'Ăn Uống',
    icon_path: '🍔',
    type: 'expense',
    subcategories: [
      { id: 'c1-1', name: 'Nhà Hàng', parent_id: 'c1', icon_path: '🍽️', type: 'expense' },
      { id: 'c1-2', name: 'Cà Phê', parent_id: 'c1', icon_path: '☕', type: 'expense' },
      { id: 'c1-3', name: 'Siêu Thị', parent_id: 'c1', icon_path: '🛒', type: 'expense' },
    ],
  },
  {
    id: 'c2',
    name: 'Di Chuyển',
    icon_path: '🚗',
    type: 'expense',
    subcategories: [
      { id: 'c2-1', name: 'Xăng Xe', parent_id: 'c2', icon_path: '⛽', type: 'expense' },
      { id: 'c2-2', name: 'Taxi/Grab', parent_id: 'c2', icon_path: '🚕', type: 'expense' },
      { id: 'c2-3', name: 'Bảo Dưỡng Xe', parent_id: 'c2', icon_path: '🔧', type: 'expense' },
    ],
  },
  {
    id: 'c3',
    name: 'Mua Sắm',
    icon_path: '🛍️',
    type: 'expense',
    subcategories: [
      { id: 'c3-1', name: 'Quần Áo', parent_id: 'c3', icon_path: '👕', type: 'expense' },
      { id: 'c3-2', name: 'Điện Tử', parent_id: 'c3', icon_path: '📱', type: 'expense' },
      { id: 'c3-3', name: 'Khác', parent_id: 'c3', icon_path: '🎁', type: 'expense' },
    ],
  },
  {
    id: 'c4',
    name: 'Giải Trí',
    icon_path: '🎮',
    type: 'expense',
    subcategories: [
      { id: 'c4-1', name: 'Phim Ảnh', parent_id: 'c4', icon_path: '🎬', type: 'expense' },
      { id: 'c4-2', name: 'Du Lịch', parent_id: 'c4', icon_path: '✈️', type: 'expense' },
      { id: 'c4-3', name: 'Thể Thao', parent_id: 'c4', icon_path: '⚽', type: 'expense' },
    ],
  },
  {
    id: 'c5',
    name: 'Hóa Đơn',
    icon_path: '📄',
    type: 'expense',
    subcategories: [
      { id: 'c5-1', name: 'Điện Nước', parent_id: 'c5', icon_path: '💡', type: 'expense' },
      { id: 'c5-2', name: 'Internet', parent_id: 'c5', icon_path: '📶', type: 'expense' },
      { id: 'c5-3', name: 'Điện Thoại', parent_id: 'c5', icon_path: '📞', type: 'expense' },
    ],
  },
  {
    id: 'c6',
    name: 'Lương',
    icon_path: '💰',
    type: 'income',
    subcategories: [
      { id: 'c6-1', name: 'Lương Chính', parent_id: 'c6', icon_path: '💼', type: 'income' },
      { id: 'c6-2', name: 'Thưởng', parent_id: 'c6', icon_path: '🎉', type: 'income' },
      { id: 'c6-3', name: 'Làm Thêm', parent_id: 'c6', icon_path: '⏰', type: 'income' },
    ],
  },
  {
    id: 'c7',
    name: 'Đầu Tư',
    icon_path: '📈',
    type: 'income',
    subcategories: [
      { id: 'c7-1', name: 'Cổ Phiếu', parent_id: 'c7', icon_path: '📊', type: 'income' },
      { id: 'c7-2', name: 'Tiền Lãi', parent_id: 'c7', icon_path: '🏦', type: 'income' },
      { id: 'c7-3', name: 'Bất Động Sản', parent_id: 'c7', icon_path: '🏠', type: 'income' },
    ],
  },
  {
    id: 'c8',
    name: 'Khác',
    icon_path: '📦',
    type: 'income',
    subcategories: [
      { id: 'c8-1', name: 'Quà Tặng', parent_id: 'c8', icon_path: '🎁', type: 'income' },
      { id: 'c8-2', name: 'Hoàn Tiền', parent_id: 'c8', icon_path: '↩️', type: 'income' },
    ],
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    wallet_id: '1',
    amount: 150000,
    category_id: 'c1',
    sub_category_id: 'c1-1',
    type: 'expense',
    date: '2025-11-06T12:30:00',
    description: 'Ăn trưa với đồng nghiệp',
  },
  {
    id: 't2',
    wallet_id: '2',
    amount: 20000000,
    category_id: 'c6',
    sub_category_id: 'c6-1',
    type: 'income',
    date: '2025-11-05T09:00:00',
    description: 'Lương tháng 11',
  },
  {
    id: 't3',
    wallet_id: '1',
    amount: 50000,
    category_id: 'c1',
    sub_category_id: 'c1-2',
    type: 'expense',
    date: '2025-11-05T15:00:00',
    description: 'Cà phê chiều',
  },
  {
    id: 't4',
    wallet_id: '3',
    amount: 1500000,
    category_id: 'c3',
    sub_category_id: 'c3-2',
    type: 'expense',
    date: '2025-11-04T18:00:00',
    description: 'Mua tai nghe bluetooth',
  },
  {
    id: 't5',
    wallet_id: '2',
    amount: 300000,
    category_id: 'c2',
    sub_category_id: 'c2-1',
    type: 'expense',
    date: '2025-11-04T08:00:00',
    description: 'Đổ xăng xe',
  },
  {
    id: 't6',
    wallet_id: '1',
    amount: 85000,
    category_id: 'c2',
    sub_category_id: 'c2-2',
    type: 'expense',
    date: '2025-11-03T20:00:00',
    description: 'Grab về nhà',
  },
  {
    id: 't7',
    wallet_id: '2',
    amount: 500000,
    category_id: 'c5',
    sub_category_id: 'c5-1',
    type: 'expense',
    date: '2025-11-03T10:00:00',
    description: 'Tiền điện nước tháng 11',
  },
  {
    id: 't8',
    wallet_id: '1',
    amount: 250000,
    category_id: 'c1',
    sub_category_id: 'c1-3',
    type: 'expense',
    date: '2025-11-02T17:00:00',
    description: 'Mua đồ ăn siêu thị',
  },
  {
    id: 't9',
    wallet_id: '4',
    amount: 2000000,
    category_id: 'c7',
    sub_category_id: 'c7-1',
    type: 'income',
    date: '2025-11-01T10:00:00',
    description: 'Lợi nhuận cổ phiếu',
  },
  {
    id: 't10',
    wallet_id: '1',
    amount: 180000,
    category_id: 'c4',
    sub_category_id: 'c4-1',
    type: 'expense',
    date: '2025-10-31T19:00:00',
    description: 'Vé xem phim',
  },
];

// Add category and wallet info to transactions
mockTransactions.forEach(transaction => {
  const category = mockCategories.find(c => c.id === transaction.category_id);
  if (category && transaction.sub_category_id) {
    transaction.category = category.subcategories?.find(sc => sc.id === transaction.sub_category_id) || category;
  } else {
    transaction.category = category;
  }
  transaction.wallet = mockWallets.find(w => w.id === transaction.wallet_id);
});
