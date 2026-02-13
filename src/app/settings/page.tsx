'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useAuth } from '@/context/AuthContext';
import styles from './settings.module.css';

export default function SettingsPage() {
    return (
        <DashboardLayout>
            <SettingsContent />
        </DashboardLayout>
    );
}

function SettingsContent() {
    const { user, logout } = useAuth();
    const [notifications, setNotifications] = useState({
        budget: true,
        savings: true,
        weekly: false,
    });
    const [currency, setCurrency] = useState('VND');
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleReset = () => {
        if (confirm('Bạn có chắc muốn xóa tất cả dữ liệu? Hành động này không thể hoàn tác!')) {
            localStorage.removeItem('penguinfinance_data');
            window.location.reload();
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <h1>⚙️ Cài đặt</h1>
                <p className={styles.subtitle}>Tùy chỉnh trải nghiệm PenguinFinance của bạn</p>
            </div>

            {/* Profile */}
            <div className={`glass-card ${styles.section}`}>
                <h3 className={styles.sectionTitle}>👤 Hồ sơ</h3>
                <div className={styles.profileCard}>
                    <div className={styles.avatar}>
                        <PenguinMascot mood="happy" size={80} />
                    </div>
                    <div className={styles.profileInfo}>
                        <div className="form-group">
                            <label className="form-label">Tên hiển thị</label>
                            <input className="form-input" value={user?.displayName || 'Penguin Admin'} readOnly />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Tên đăng nhập</label>
                            <input className="form-input" value={user?.username || 'admin'} readOnly />
                        </div>
                    </div>
                </div>
            </div>

            {/* Preferences */}
            <div className={`glass-card ${styles.section}`}>
                <h3 className={styles.sectionTitle}>🎨 Tùy chỉnh</h3>
                <div className={styles.prefGrid}>
                    <div className="form-group">
                        <label className="form-label">Đơn vị tiền tệ</label>
                        <select className="form-select" value={currency} onChange={e => setCurrency(e.target.value)}>
                            <option value="VND">🇻🇳 VNĐ - Việt Nam Đồng</option>
                            <option value="USD">🇺🇸 USD - US Dollar</option>
                            <option value="EUR">🇪🇺 EUR - Euro</option>
                            <option value="JPY">🇯🇵 JPY - Japanese Yen</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Ngôn ngữ</label>
                        <select className="form-select" defaultValue="vi">
                            <option value="vi">🇻🇳 Tiếng Việt</option>
                            <option value="en">🇺🇸 English</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className={`glass-card ${styles.section}`}>
                <h3 className={styles.sectionTitle}>🔔 Thông báo</h3>
                <div className={styles.notifList}>
                    <div className={styles.notifItem}>
                        <div>
                            <span className={styles.notifName}>Cảnh báo vượt ngân sách</span>
                            <span className={styles.notifDesc}>Thông báo khi chi tiêu vượt giới hạn</span>
                        </div>
                        <button
                            className={`${styles.toggle} ${notifications.budget ? styles.on : ''}`}
                            onClick={() => setNotifications({ ...notifications, budget: !notifications.budget })}
                        >
                            <div className={styles.toggleThumb} />
                        </button>
                    </div>
                    <div className={styles.notifItem}>
                        <div>
                            <span className={styles.notifName}>Nhắc nhở tiết kiệm</span>
                            <span className={styles.notifDesc}>Nhắc bạn thêm tiền vào mục tiêu</span>
                        </div>
                        <button
                            className={`${styles.toggle} ${notifications.savings ? styles.on : ''}`}
                            onClick={() => setNotifications({ ...notifications, savings: !notifications.savings })}
                        >
                            <div className={styles.toggleThumb} />
                        </button>
                    </div>
                    <div className={styles.notifItem}>
                        <div>
                            <span className={styles.notifName}>Báo cáo hàng tuần</span>
                            <span className={styles.notifDesc}>Nhận tổng kết tài chính mỗi tuần</span>
                        </div>
                        <button
                            className={`${styles.toggle} ${notifications.weekly ? styles.on : ''}`}
                            onClick={() => setNotifications({ ...notifications, weekly: !notifications.weekly })}
                        >
                            <div className={styles.toggleThumb} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Danger Zone */}
            <div className={`glass-card ${styles.section} ${styles.dangerSection}`}>
                <h3 className={styles.sectionTitle}>⚠️ Khu vực nguy hiểm</h3>
                <div className={styles.dangerActions}>
                    <div>
                        <span className={styles.dangerName}>Xóa tất cả dữ liệu</span>
                        <span className={styles.dangerDesc}>Xóa toàn bộ giao dịch, ngân sách và mục tiêu tiết kiệm</span>
                    </div>
                    <button className="btn btn-danger" onClick={handleReset}>🗑️ Xóa dữ liệu</button>
                </div>
                <div className={styles.dangerActions}>
                    <div>
                        <span className={styles.dangerName}>Đăng xuất</span>
                        <span className={styles.dangerDesc}>Thoát khỏi tài khoản hiện tại</span>
                    </div>
                    <button className="btn btn-secondary" onClick={logout}>🚪 Đăng xuất</button>
                </div>
            </div>

            {/* Save button */}
            <div className={styles.saveBar}>
                <button className="btn btn-primary" onClick={handleSave}>
                    {saved ? '✅ Đã lưu!' : '💾 Lưu cài đặt'}
                </button>
            </div>

            {/* About */}
            <div className={`glass-card ${styles.aboutCard}`}>
                <PenguinMascot mood="love" size={60} />
                <div>
                    <h4>PenguinFinance v1.0 🐧</h4>
                    <p>Quản lý tài chính thông minh cùng chú Penguin dễ thương.</p>
                    <p className={styles.credits}>Made with ❤️ & 🐧</p>
                </div>
            </div>
        </div>
    );
}
