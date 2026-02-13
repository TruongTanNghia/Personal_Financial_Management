'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Sidebar from './Sidebar';
import styles from './DashboardLayout.module.css';
import { FinanceProvider } from '@/context/FinanceContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    React.useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading) {
        return (
            <div className={styles.loader}>
                <div className={styles.penguinLoader}>
                    🐧
                </div>
                <p>Đang tải...</p>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    return (
        <FinanceProvider>
            <div className={styles.layout}>
                <Sidebar />
                <main className={styles.main}>
                    <div className={styles.content}>
                        {children}
                    </div>
                </main>
            </div>
        </FinanceProvider>
    );
}
