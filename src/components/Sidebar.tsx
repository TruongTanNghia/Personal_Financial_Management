'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import styles from './Sidebar.module.css';

const menuItems = [
    { path: '/dashboard', label: 'Tổng quan', icon: '🏠', emoji: '🐧' },
    { path: '/income', label: 'Thu nhập', icon: '💰', emoji: '🐧' },
    { path: '/expenses', label: 'Chi tiêu', icon: '💸', emoji: '🐧' },
    { path: '/budget', label: 'Ngân sách', icon: '📊', emoji: '🐧' },
    { path: '/savings', label: 'Tiết kiệm', icon: '🎯', emoji: '🐧' },
    { path: '/transactions', label: 'Giao dịch', icon: '📋', emoji: '🐧' },
    { path: '/reports', label: 'Báo cáo', icon: '📈', emoji: '🐧' },
    { path: '/settings', label: 'Cài đặt', icon: '⚙️', emoji: '🐧' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
            {/* Logo */}
            <div className={styles.logo}>
                <div className={styles.logoIcon}>🐧</div>
                {!collapsed && (
                    <div className={styles.logoText}>
                        <span className={styles.logoTitle}>PenguinFinance</span>
                        <span className={styles.logoSub}>Quản lý tài chính</span>
                    </div>
                )}
                <button className={styles.collapseBtn} onClick={() => setCollapsed(!collapsed)}>
                    {collapsed ? '→' : '←'}
                </button>
            </div>

            {/* Navigation */}
            <nav className={styles.nav}>
                {menuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                        >
                            <span className={styles.navIcon}>{item.icon}</span>
                            {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
                            {isActive && <div className={styles.activeIndicator} />}
                        </Link>
                    );
                })}
            </nav>

            {/* User section */}
            <div className={styles.userSection}>
                <div className={styles.userInfo}>
                    <div className={styles.userAvatar}>{user?.avatar || '🐧'}</div>
                    {!collapsed && (
                        <div className={styles.userDetails}>
                            <span className={styles.userName}>{user?.displayName || 'Pengu'}</span>
                            <span className={styles.userRole}>Admin</span>
                        </div>
                    )}
                </div>
                <button className={styles.logoutBtn} onClick={logout} title="Đăng xuất">
                    🚪
                </button>
            </div>
        </aside>
    );
}
