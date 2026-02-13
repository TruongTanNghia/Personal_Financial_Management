// 🐧 PenguinFinance - Mock Data

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: string;
  icon: string;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  icon: string;
  color: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  icon: string;
  color: string;
  deadline: string;
}

export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  frequency: string;
  icon: string;
  color: string;
}

export const CATEGORIES = {
  income: [
    { name: 'Lương', icon: '💰', color: '#4ECB71' },
    { name: 'Freelance', icon: '💻', color: '#47B5FF' },
    { name: 'Đầu tư', icon: '📈', color: '#A78BFA' },
    { name: 'Thưởng', icon: '🎁', color: '#FFB347' },
    { name: 'Khác', icon: '✨', color: '#F472B6' },
  ],
  expense: [
    { name: 'Ăn uống', icon: '🍜', color: '#FF6B6B' },
    { name: 'Di chuyển', icon: '🚗', color: '#47B5FF' },
    { name: 'Mua sắm', icon: '🛍️', color: '#F472B6' },
    { name: 'Giải trí', icon: '🎮', color: '#A78BFA' },
    { name: 'Hóa đơn', icon: '📄', color: '#FFB347' },
    { name: 'Sức khỏe', icon: '💊', color: '#4ECB71' },
    { name: 'Giáo dục', icon: '📚', color: '#6C63FF' },
    { name: 'Nhà ở', icon: '🏠', color: '#00D4AA' },
    { name: 'Khác', icon: '📌', color: '#94A3B8' },
  ],
};

export const initialTransactions: Transaction[] = [
  { id: '1', type: 'income', category: 'Lương', description: 'Lương tháng 2', amount: 25000000, date: '2026-02-01', icon: '💰' },
  { id: '2', type: 'expense', category: 'Ăn uống', description: 'Đi ăn với bạn bè', amount: 350000, date: '2026-02-02', icon: '🍜' },
  { id: '3', type: 'expense', category: 'Di chuyển', description: 'Xăng xe tháng 2', amount: 500000, date: '2026-02-03', icon: '🚗' },
  { id: '4', type: 'income', category: 'Freelance', description: 'Dự án website ABC', amount: 8000000, date: '2026-02-04', icon: '💻' },
  { id: '5', type: 'expense', category: 'Mua sắm', description: 'Mua áo mới', amount: 450000, date: '2026-02-05', icon: '🛍️' },
  { id: '6', type: 'expense', category: 'Hóa đơn', description: 'Tiền điện tháng 1', amount: 850000, date: '2026-02-05', icon: '📄' },
  { id: '7', type: 'expense', category: 'Giải trí', description: 'Xem phim CGV', amount: 200000, date: '2026-02-06', icon: '🎮' },
  { id: '8', type: 'income', category: 'Đầu tư', description: 'Cổ tức VNM', amount: 2500000, date: '2026-02-07', icon: '📈' },
  { id: '9', type: 'expense', category: 'Sức khỏe', description: 'Khám sức khỏe', amount: 1200000, date: '2026-02-07', icon: '💊' },
  { id: '10', type: 'expense', category: 'Ăn uống', description: 'Cà phê sáng', amount: 45000, date: '2026-02-08', icon: '🍜' },
  { id: '11', type: 'expense', category: 'Giáo dục', description: 'Khóa học React', amount: 1500000, date: '2026-02-08', icon: '📚' },
  { id: '12', type: 'income', category: 'Thưởng', description: 'Thưởng KPI Q4', amount: 5000000, date: '2026-02-09', icon: '🎁' },
  { id: '13', type: 'expense', category: 'Nhà ở', description: 'Tiền thuê nhà', amount: 5000000, date: '2026-02-10', icon: '🏠' },
  { id: '14', type: 'expense', category: 'Ăn uống', description: 'Đặt GrabFood', amount: 120000, date: '2026-02-10', icon: '🍜' },
  { id: '15', type: 'expense', category: 'Mua sắm', description: 'Phụ kiện điện thoại', amount: 350000, date: '2026-02-11', icon: '🛍️' },
  { id: '16', type: 'income', category: 'Freelance', description: 'Fix bug cho khách', amount: 3000000, date: '2026-02-11', icon: '💻' },
  { id: '17', type: 'expense', category: 'Giải trí', description: 'Spotify Premium', amount: 59000, date: '2026-02-12', icon: '🎮' },
  { id: '18', type: 'expense', category: 'Di chuyển', description: 'Grab đi làm', amount: 85000, date: '2026-02-12', icon: '🚗' },
  { id: '19', type: 'expense', category: 'Ăn uống', description: 'Trà sữa Phúc Long', amount: 65000, date: '2026-02-13', icon: '🍜' },
  { id: '20', type: 'income', category: 'Khác', description: 'Bán đồ cũ Shopee', amount: 800000, date: '2026-02-13', icon: '✨' },
];

export const initialBudgets: Budget[] = [
  { id: 'b1', category: 'Ăn uống', limit: 3000000, spent: 580000, icon: '🍜', color: '#FF6B6B' },
  { id: 'b2', category: 'Di chuyển', limit: 1500000, spent: 585000, icon: '🚗', color: '#47B5FF' },
  { id: 'b3', category: 'Mua sắm', limit: 2000000, spent: 800000, icon: '🛍️', color: '#F472B6' },
  { id: 'b4', category: 'Giải trí', limit: 1000000, spent: 259000, icon: '🎮', color: '#A78BFA' },
  { id: 'b5', category: 'Hóa đơn', limit: 2000000, spent: 850000, icon: '📄', color: '#FFB347' },
  { id: 'b6', category: 'Sức khỏe', limit: 2000000, spent: 1200000, icon: '💊', color: '#4ECB71' },
  { id: 'b7', category: 'Giáo dục', limit: 3000000, spent: 1500000, icon: '📚', color: '#6C63FF' },
  { id: 'b8', category: 'Nhà ở', limit: 6000000, spent: 5000000, icon: '🏠', color: '#00D4AA' },
];

export const initialSavingsGoals: SavingsGoal[] = [
  { id: 's1', name: 'Mua MacBook Pro', target: 45000000, current: 28000000, icon: '💻', color: '#47B5FF', deadline: '2026-06-30' },
  { id: 's2', name: 'Du lịch Nhật Bản', target: 30000000, current: 12000000, icon: '✈️', color: '#A78BFA', deadline: '2026-12-15' },
  { id: 's3', name: 'Quỹ khẩn cấp', target: 50000000, current: 35000000, icon: '🛡️', color: '#4ECB71', deadline: '2026-09-01' },
  { id: 's4', name: 'Xe máy mới', target: 60000000, current: 15000000, icon: '🏍️', color: '#FFB347', deadline: '2027-03-01' },
];

export const initialIncomeSources: IncomeSource[] = [
  { id: 'i1', name: 'Lương chính', amount: 25000000, frequency: 'Hàng tháng', icon: '💰', color: '#4ECB71' },
  { id: 'i2', name: 'Freelance', amount: 8000000, frequency: 'Không cố định', icon: '💻', color: '#47B5FF' },
  { id: 'i3', name: 'Đầu tư cổ phiếu', amount: 2500000, frequency: 'Hàng quý', icon: '📈', color: '#A78BFA' },
  { id: 'i4', name: 'Bán hàng online', amount: 800000, frequency: 'Không cố định', icon: '🛒', color: '#FFB347' },
];

// Helper to format Vietnamese currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Helper to format date
export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
};

// Monthly data for charts
export const monthlyData = [
  { month: 'T1', income: 28000000, expense: 18000000 },
  { month: 'T2', income: 33500000, expense: 15500000 },
  { month: 'T3', income: 30000000, expense: 20000000 },
  { month: 'T4', income: 35000000, expense: 22000000 },
  { month: 'T5', income: 32000000, expense: 19000000 },
  { month: 'T6', income: 38000000, expense: 21000000 },
  { month: 'T7', income: 29000000, expense: 17000000 },
  { month: 'T8', income: 31000000, expense: 23000000 },
  { month: 'T9', income: 36000000, expense: 20000000 },
  { month: 'T10', income: 34000000, expense: 19500000 },
  { month: 'T11', income: 40000000, expense: 25000000 },
  { month: 'T12', income: 44300000, expense: 10774000 },
];
