export interface Wallet {
  id: string;
  user_id: string;
  name: string;
  balance: number;
  type: 'cash' | 'bank' | 'credit' | 'investment';
  icon?: string;
}

export interface Category {
  id: string;
  name: string;
  parent_id?: string;
  icon_path: string;
  type: 'expense' | 'income';
  subcategories?: Category[];
}

export interface Transaction {
  id: string;
  wallet_id: string;
  amount: number;
  category_id: string;
  sub_category_id?: string;
  type: 'expense' | 'income';
  date: string;
  description?: string;
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
  category?: Category;
  wallet?: Wallet;
}

export interface TransactionFilter {
  wallet_id?: string;
  category_id?: string;
  type?: 'expense' | 'income';
  start_date?: string;
  end_date?: string;
}
