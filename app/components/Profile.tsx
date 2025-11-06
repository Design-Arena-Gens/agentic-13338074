'use client';

import { useState } from 'react';
import {
  User,
  Settings,
  Bell,
  Lock,
  Globe,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Database,
  Trash2,
} from 'lucide-react';

export default function Profile() {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const user = {
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    avatar: '👤',
  };

  const menuItems = [
    {
      icon: Settings,
      label: 'Cài Đặt Chung',
      description: 'Tùy chỉnh ứng dụng',
      onClick: () => alert('Cài đặt chung'),
    },
    {
      icon: Bell,
      label: 'Thông Báo',
      description: 'Quản lý thông báo',
      onClick: () => alert('Cài đặt thông báo'),
    },
    {
      icon: Lock,
      label: 'Bảo Mật',
      description: 'Mật khẩu và xác thực',
      onClick: () => alert('Cài đặt bảo mật'),
    },
    {
      icon: Globe,
      label: 'Ngôn Ngữ',
      description: 'Tiếng Việt',
      onClick: () => alert('Chọn ngôn ngữ'),
    },
    {
      icon: Database,
      label: 'Sao Lưu Dữ Liệu',
      description: 'Sao lưu và khôi phục',
      onClick: () => alert('Sao lưu dữ liệu'),
    },
    {
      icon: Shield,
      label: 'Quyền Riêng Tư',
      description: 'Chính sách và điều khoản',
      onClick: () => alert('Quyền riêng tư'),
    },
    {
      icon: HelpCircle,
      label: 'Trợ Giúp',
      description: 'Hướng dẫn sử dụng',
      onClick: () => alert('Trợ giúp'),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 pt-8 pb-16">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-5xl mb-4">
            {user.avatar}
          </div>
          <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
          <p className="text-primary-100">{user.email}</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-800">4</div>
              <div className="text-sm text-gray-500 mt-1">Ví</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">10</div>
              <div className="text-sm text-gray-500 mt-1">Giao dịch</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">8</div>
              <div className="text-sm text-gray-500 mt-1">Danh mục</div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">{item.label}</div>
                  <div className="text-sm text-gray-500">{item.description}</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
          <button
            onClick={() => alert('Xóa tất cả dữ liệu')}
            className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors border-b border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-red-600">Xóa Tất Cả Dữ Liệu</div>
                <div className="text-sm text-gray-500">Không thể khôi phục</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-red-600">Đăng Xuất</div>
                <div className="text-sm text-gray-500">Thoát khỏi tài khoản</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Version Info */}
        <div className="text-center text-sm text-gray-500 py-4">
          <p>Phiên bản 1.0.0</p>
          <p className="mt-1">© 2025 Quản Lý Tài Chính</p>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-xl font-bold mb-2 text-gray-800">Xác Nhận Đăng Xuất</h3>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn đăng xuất khỏi tài khoản?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-medium"
              >
                Hủy
              </button>
              <button
                onClick={() => {
                  alert('Đã đăng xuất');
                  setShowLogoutConfirm(false);
                }}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium"
              >
                Đăng Xuất
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
