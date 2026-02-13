'use client';

import React, { useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency, monthlyData, CATEGORIES } from '@/data/mockData';
import styles from './reports.module.css';

export default function ReportsPage() {
    return (
        <DashboardLayout>
            <ReportsContent />
        </DashboardLayout>
    );
}

function ReportsContent() {
    const { transactions, totalIncome, totalExpenses, totalBalance } = useFinance();

    const maxMonthly = Math.max(...monthlyData.map(d => Math.max(d.income, d.expense)));
    const avgIncome = monthlyData.reduce((s, d) => s + d.income, 0) / monthlyData.length;
    const avgExpense = monthlyData.reduce((s, d) => s + d.expense, 0) / monthlyData.length;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100) : 0;

    const topExpenses = useMemo(() => {
        const map: Record<string, number> = {};
        transactions.filter(t => t.type === 'expense').forEach(t => {
            map[t.category] = (map[t.category] || 0) + t.amount;
        });
        return Object.entries(map)
            .map(([cat, amount]) => {
                const c = CATEGORIES.expense.find(x => x.name === cat);
                return { category: cat, amount, icon: c?.icon || '📌', color: c?.color || '#94A3B8' };
            })
            .sort((a, b) => b.amount - a.amount)
            .slice(0, 5);
    }, [transactions]);

    const topIncome = useMemo(() => {
        const map: Record<string, number> = {};
        transactions.filter(t => t.type === 'income').forEach(t => {
            map[t.category] = (map[t.category] || 0) + t.amount;
        });
        return Object.entries(map)
            .map(([cat, amount]) => {
                const c = CATEGORIES.income.find(x => x.name === cat);
                return { category: cat, amount, icon: c?.icon || '✨', color: c?.color || '#4ECB71' };
            })
            .sort((a, b) => b.amount - a.amount);
    }, [transactions]);

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <div>
                    <h1>📈 Báo cáo</h1>
                    <p className={styles.subtitle}>Phân tích chi tiết tình hình tài chính</p>
                </div>
                <PenguinMascot mood={savingsRate > 30 ? 'celebrate' : savingsRate > 10 ? 'happy' : 'warning'} size={80} />
            </div>

            {/* Summary Cards */}
            <div className={styles.summaryGrid}>
                <div className={`glass-card ${styles.summaryCard}`}>
                    <span className={styles.summaryIcon}>💎</span>
                    <div>
                        <span className={styles.summaryLabel}>Số dư hiện tại</span>
                        <span className={`${styles.summaryValue} ${totalBalance >= 0 ? styles.positive : styles.negative}`}>
                            {formatCurrency(totalBalance)}
                        </span>
                    </div>
                </div>
                <div className={`glass-card ${styles.summaryCard}`}>
                    <span className={styles.summaryIcon}>📊</span>
                    <div>
                        <span className={styles.summaryLabel}>Tỷ lệ tiết kiệm</span>
                        <span className={`${styles.summaryValue} ${savingsRate > 20 ? styles.positive : styles.negative}`}>
                            {savingsRate.toFixed(1)}%
                        </span>
                    </div>
                </div>
                <div className={`glass-card ${styles.summaryCard}`}>
                    <span className={styles.summaryIcon}>📈</span>
                    <div>
                        <span className={styles.summaryLabel}>TB thu nhập/tháng</span>
                        <span className={styles.summaryValue}>{formatCurrency(avgIncome)}</span>
                    </div>
                </div>
                <div className={`glass-card ${styles.summaryCard}`}>
                    <span className={styles.summaryIcon}>📉</span>
                    <div>
                        <span className={styles.summaryLabel}>TB chi tiêu/tháng</span>
                        <span className={styles.summaryValue}>{formatCurrency(avgExpense)}</span>
                    </div>
                </div>
            </div>

            {/* Monthly Comparison Chart */}
            <div className={`glass-card ${styles.chartCard}`}>
                <h3 className={styles.sectionTitle}>📊 So sánh Thu chi theo tháng</h3>
                <div className={styles.compChart}>
                    {monthlyData.map((item, idx) => {
                        const net = item.income - item.expense;
                        return (
                            <div key={idx} className={styles.compItem}>
                                <div className={styles.compBars}>
                                    <div className={styles.compBar} style={{ height: `${(item.income / maxMonthly) * 100}%` }}>
                                        <div className={styles.compBarIncome} />
                                    </div>
                                    <div className={styles.compBar} style={{ height: `${(item.expense / maxMonthly) * 100}%` }}>
                                        <div className={styles.compBarExpense} />
                                    </div>
                                </div>
                                <span className={styles.compLabel}>{item.month}</span>
                                <span className={`${styles.compNet} ${net >= 0 ? styles.positive : styles.negative}`}>
                                    {net >= 0 ? '+' : ''}{(net / 1000000).toFixed(0)}M
                                </span>
                            </div>
                        );
                    })}
                </div>
                <div className={styles.chartLegend}>
                    <span><i className={styles.legendIncome} /> Thu nhập</span>
                    <span><i className={styles.legendExpense} /> Chi tiêu</span>
                </div>
            </div>

            {/* Top Categories */}
            <div className={styles.categoriesRow}>
                <div className={`glass-card ${styles.catCard}`}>
                    <h3 className={styles.sectionTitle}>🏆 Top chi tiêu</h3>
                    <div className={styles.catList}>
                        {topExpenses.map((cat, idx) => (
                            <div key={idx} className={styles.catItem}>
                                <span className={styles.catRank}>#{idx + 1}</span>
                                <span className={styles.catIcon}>{cat.icon}</span>
                                <span className={styles.catName}>{cat.category}</span>
                                <div className={styles.catBar}>
                                    <div className={styles.catFill} style={{ width: `${(cat.amount / (topExpenses[0]?.amount || 1)) * 100}%`, background: cat.color }} />
                                </div>
                                <span className={styles.catAmount}>{formatCurrency(cat.amount)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`glass-card ${styles.catCard}`}>
                    <h3 className={styles.sectionTitle}>💰 Nguồn thu nhập</h3>
                    <div className={styles.catList}>
                        {topIncome.map((cat, idx) => (
                            <div key={idx} className={styles.catItem}>
                                <span className={styles.catRank}>#{idx + 1}</span>
                                <span className={styles.catIcon}>{cat.icon}</span>
                                <span className={styles.catName}>{cat.category}</span>
                                <div className={styles.catBar}>
                                    <div className={styles.catFill} style={{ width: `${(cat.amount / (topIncome[0]?.amount || 1)) * 100}%`, background: cat.color }} />
                                </div>
                                <span className={styles.catAmount}>{formatCurrency(cat.amount)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Penguin Insight */}
            <div className={`glass-card ${styles.insightCard}`}>
                <PenguinMascot mood="think" size={70} />
                <div className={styles.insightText}>
                    <h4>🐧 Nhận xét của Pengu</h4>
                    {savingsRate > 30 ? (
                        <p>Tuyệt vời! Bạn đang tiết kiệm rất tốt ({savingsRate.toFixed(1)}%). Hãy tiếp tục phát huy nhé! 🎉</p>
                    ) : savingsRate > 10 ? (
                        <p>Khá tốt! Tỷ lệ tiết kiệm {savingsRate.toFixed(1)}% là ổn. Cố gắng tăng lên 30% để an toàn hơn nhé! 💪</p>
                    ) : (
                        <p>Hmm, tỷ lệ tiết kiệm chỉ {savingsRate.toFixed(1)}%. Bạn nên cân nhắc giảm chi tiêu ở một số danh mục! ⚠️</p>
                    )}
                </div>
            </div>
        </div>
    );
}
