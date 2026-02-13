'use client';

import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency, CATEGORIES } from '@/data/mockData';
import styles from './expenses.module.css';

export default function ExpensesPage() {
    return (
        <DashboardLayout>
            <ExpensesContent />
        </DashboardLayout>
    );
}

function ExpensesContent() {
    const { transactions, addTransaction, totalExpenses } = useFinance();
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ category: 'Ăn uống', description: '', amount: '' });

    const expenseTransactions = useMemo(() =>
        transactions
            .filter(t => t.type === 'expense')
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        [transactions]
    );

    const expenseByCategory = useMemo(() => {
        const map: Record<string, number> = {};
        expenseTransactions.forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
        return Object.entries(map)
            .map(([cat, amount]) => {
                const c = CATEGORIES.expense.find(x => x.name === cat);
                return { category: cat, amount, icon: c?.icon || '📌', color: c?.color || '#94A3B8' };
            })
            .sort((a, b) => b.amount - a.amount);
    }, [expenseTransactions]);

    const maxCat = Math.max(...expenseByCategory.map(c => c.amount), 1);

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        const cat = CATEGORIES.expense.find(c => c.name === formData.category);
        addTransaction({
            type: 'expense',
            category: formData.category,
            description: formData.description,
            amount: Number(formData.amount),
            date: new Date().toISOString().split('T')[0],
            icon: cat?.icon || '📌',
        });
        setShowModal(false);
        setFormData({ category: 'Ăn uống', description: '', amount: '' });
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <div>
                    <h1>💸 Chi tiêu</h1>
                    <p className={styles.subtitle}>Theo dõi và quản lý chi tiêu hàng ngày</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Thêm chi tiêu</button>
            </div>

            {/* Total */}
            <div className={styles.totalCard}>
                <div className={styles.totalInfo}>
                    <span className={styles.totalLabel}>Tổng chi tiêu</span>
                    <span className={styles.totalValue}>{formatCurrency(totalExpenses)}</span>
                </div>
                <PenguinMascot mood={totalExpenses > 10000000 ? 'warning' : 'think'} size={70} />
            </div>

            {/* Category breakdown */}
            <div className={`glass-card ${styles.categorySection}`}>
                <h3 className={styles.sectionTitle}>🍕 Chi tiêu theo danh mục</h3>
                <div className={styles.categoryList}>
                    {expenseByCategory.map((cat, idx) => (
                        <div key={idx} className={styles.catItem}>
                            <div className={styles.catLeft}>
                                <span className={styles.catIcon} style={{ background: `${cat.color}20` }}>{cat.icon}</span>
                                <div className={styles.catInfo}>
                                    <span className={styles.catName}>{cat.category}</span>
                                    <div className={styles.catBar}>
                                        <div className={styles.catFill} style={{ width: `${(cat.amount / maxCat) * 100}%`, background: cat.color }} />
                                    </div>
                                </div>
                            </div>
                            <span className={styles.catAmount}>{formatCurrency(cat.amount)}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Transaction list */}
            <div className={`glass-card ${styles.listSection}`}>
                <h3 className={styles.sectionTitle}>📋 Lịch sử chi tiêu</h3>
                <div className={styles.transactionList}>
                    {expenseTransactions.length === 0 ? (
                        <div className="empty-state">
                            <PenguinMascot mood="happy" size={80} />
                            <h3>Chưa có chi tiêu nào</h3>
                            <p>Tuyệt vời! Bạn chưa chi tiền nào 🎉</p>
                        </div>
                    ) : (
                        expenseTransactions.map(tx => (
                            <div key={tx.id} className={styles.txItem}>
                                <div className={styles.txIcon}>{tx.icon}</div>
                                <div className={styles.txInfo}>
                                    <span className={styles.txDesc}>{tx.description}</span>
                                    <span className={styles.txCat}>{tx.category} • {tx.date}</span>
                                </div>
                                <span className={styles.txAmount}>-{formatCurrency(tx.amount)}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>💸 Thêm chi tiêu</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleAdd} className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Danh mục</label>
                                <select className="form-select" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    {CATEGORIES.expense.map(c => (
                                        <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Mô tả</label>
                                <input className="form-input" placeholder="Ví dụ: Ăn trưa" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Số tiền (VNĐ)</label>
                                <input className="form-input" type="number" placeholder="0" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} required min="1" />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                                <button type="submit" className="btn btn-danger">Thêm chi tiêu</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
