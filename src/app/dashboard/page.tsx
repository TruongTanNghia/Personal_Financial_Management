'use client';

import React, { useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency, monthlyData, CATEGORIES } from '@/data/mockData';
import styles from './dashboard.module.css';

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <DashboardContent />
        </DashboardLayout>
    );
}

function DashboardContent() {
    const { transactions, totalBalance, totalIncome, totalExpenses, totalSavings, savingsGoals } = useFinance();

    const recentTransactions = useMemo(
        () => [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5),
        [transactions]
    );

    const expenseByCategory = useMemo(() => {
        const map: Record<string, number> = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            map[t.category] = (map[t.category] || 0) + t.amount;
        });
        return Object.entries(map)
            .map(([category, amount]) => {
                const cat = CATEGORIES.expense.find(c => c.name === category);
                return { category, amount, icon: cat?.icon || '📌', color: cat?.color || '#94A3B8' };
            })
            .sort((a, b) => b.amount - a.amount);
    }, [transactions]);

    const totalCatExpense = expenseByCategory.reduce((s, c) => s + c.amount, 0);
    const maxMonthly = Math.max(...monthlyData.map(d => Math.max(d.income, d.expense)));

    return (
        <div className={styles.dashboard}>
            {/* Welcome Banner */}
            <div className={styles.welcomeBanner}>
                <div className={styles.welcomeText}>
                    <h1>Xin chào! 👋</h1>
                    <p>Chào mừng bạn đến với PenguinFinance. Cùng xem tình hình tài chính hôm nay nhé!</p>
                </div>
                <div className={styles.welcomePenguin}>
                    <PenguinMascot mood="wave" size={100} />
                </div>
            </div>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                <div className={`${styles.statCard} ${styles.balance}`}>
                    <div className={styles.statIcon}>💎</div>
                    <div className={styles.statInfo}>
                        <span className={styles.statLabel}>Số dư tổng</span>
                        <span className={styles.statValue}>{formatCurrency(totalBalance)}</span>
                    </div>
                    <div className={styles.statBg}>💎</div>
                </div>
                <div className={`${styles.statCard} ${styles.income}`}>
                    <div className={styles.statIcon}>📈</div>
                    <div className={styles.statInfo}>
                        <span className={styles.statLabel}>Thu nhập</span>
                        <span className={styles.statValue}>{formatCurrency(totalIncome)}</span>
                    </div>
                    <div className={styles.statBg}>📈</div>
                </div>
                <div className={`${styles.statCard} ${styles.expense}`}>
                    <div className={styles.statIcon}>💸</div>
                    <div className={styles.statInfo}>
                        <span className={styles.statLabel}>Chi tiêu</span>
                        <span className={styles.statValue}>{formatCurrency(totalExpenses)}</span>
                    </div>
                    <div className={styles.statBg}>💸</div>
                </div>
                <div className={`${styles.statCard} ${styles.savings}`}>
                    <div className={styles.statIcon}>🎯</div>
                    <div className={styles.statInfo}>
                        <span className={styles.statLabel}>Tiết kiệm</span>
                        <span className={styles.statValue}>{formatCurrency(totalSavings)}</span>
                    </div>
                    <div className={styles.statBg}>🎯</div>
                </div>
            </div>

            {/* Charts Row */}
            <div className={styles.chartsRow}>
                {/* Monthly Chart */}
                <div className={`glass-card ${styles.chartCard}`}>
                    <h3 className={styles.cardTitle}>📊 Thu chi theo tháng</h3>
                    <div className={styles.barChart}>
                        {monthlyData.map((item, idx) => (
                            <div key={idx} className={styles.barGroup}>
                                <div className={styles.bars}>
                                    <div
                                        className={`${styles.bar} ${styles.barIncome}`}
                                        style={{ height: `${(item.income / maxMonthly) * 100}%` }}
                                        title={`Thu: ${formatCurrency(item.income)}`}
                                    />
                                    <div
                                        className={`${styles.bar} ${styles.barExpense}`}
                                        style={{ height: `${(item.expense / maxMonthly) * 100}%` }}
                                        title={`Chi: ${formatCurrency(item.expense)}`}
                                    />
                                </div>
                                <span className={styles.barLabel}>{item.month}</span>
                            </div>
                        ))}
                    </div>
                    <div className={styles.chartLegend}>
                        <span><i style={{ background: 'var(--accent-income)' }} /> Thu nhập</span>
                        <span><i style={{ background: 'var(--accent-expense)' }} /> Chi tiêu</span>
                    </div>
                </div>

                {/* Expense Donut */}
                <div className={`glass-card ${styles.chartCard}`}>
                    <h3 className={styles.cardTitle}>🍕 Chi tiêu theo danh mục</h3>
                    <div className={styles.donutContainer}>
                        <div className={styles.donut}>
                            <svg viewBox="0 0 36 36" className={styles.donutSvg}>
                                {(() => {
                                    let offset = 0;
                                    return expenseByCategory.slice(0, 6).map((cat, idx) => {
                                        const pct = totalCatExpense > 0 ? (cat.amount / totalCatExpense) * 100 : 0;
                                        const strokeDasharray = `${pct} ${100 - pct}`;
                                        const currentOffset = offset;
                                        offset += pct;
                                        return (
                                            <circle
                                                key={idx}
                                                cx="18" cy="18" r="15.9155"
                                                fill="none"
                                                stroke={cat.color}
                                                strokeWidth="3.5"
                                                strokeDasharray={strokeDasharray}
                                                strokeDashoffset={`${-currentOffset}`}
                                                style={{ transition: 'stroke-dasharray 1s ease' }}
                                            />
                                        );
                                    });
                                })()}
                            </svg>
                            <div className={styles.donutCenter}>
                                <PenguinMascot mood={totalExpenses > totalIncome ? 'warning' : 'happy'} size={40} animate={false} />
                            </div>
                        </div>
                        <div className={styles.donutLegend}>
                            {expenseByCategory.slice(0, 6).map((cat, idx) => (
                                <div key={idx} className={styles.legendItem}>
                                    <span className={styles.legendDot} style={{ background: cat.color }} />
                                    <span className={styles.legendLabel}>{cat.icon} {cat.category}</span>
                                    <span className={styles.legendValue}>{formatCurrency(cat.amount)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className={styles.bottomRow}>
                {/* Recent Transactions */}
                <div className={`glass-card ${styles.recentCard}`}>
                    <h3 className={styles.cardTitle}>📋 Giao dịch gần đây</h3>
                    <div className={styles.transactionList}>
                        {recentTransactions.map((tx) => (
                            <div key={tx.id} className={styles.transactionItem}>
                                <div className={styles.txIcon}>{tx.icon}</div>
                                <div className={styles.txInfo}>
                                    <span className={styles.txDesc}>{tx.description}</span>
                                    <span className={styles.txDate}>{tx.date}</span>
                                </div>
                                <span className={`${styles.txAmount} ${tx.type === 'income' ? styles.txIncome : styles.txExpense}`}>
                                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Savings Goals */}
                <div className={`glass-card ${styles.savingsCard}`}>
                    <h3 className={styles.cardTitle}>🎯 Mục tiêu tiết kiệm</h3>
                    <div className={styles.goalsList}>
                        {savingsGoals.map((goal) => {
                            const pct = Math.min((goal.current / goal.target) * 100, 100);
                            return (
                                <div key={goal.id} className={styles.goalItem}>
                                    <div className={styles.goalHeader}>
                                        <span>{goal.icon} {goal.name}</span>
                                        <span className={styles.goalPct}>{Math.round(pct)}%</span>
                                    </div>
                                    <div className={styles.goalBar}>
                                        <div
                                            className={styles.goalFill}
                                            style={{ width: `${pct}%`, background: goal.color }}
                                        >
                                            <span className={styles.goalPenguin}>🐧</span>
                                        </div>
                                    </div>
                                    <div className={styles.goalAmounts}>
                                        <span>{formatCurrency(goal.current)}</span>
                                        <span>{formatCurrency(goal.target)}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
