'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency } from '@/data/mockData';
import styles from './budget.module.css';

export default function BudgetPage() {
    return (
        <DashboardLayout>
            <BudgetContent />
        </DashboardLayout>
    );
}

function BudgetContent() {
    const { budgets, updateBudget, deleteBudget, addBudget } = useFinance();
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ category: '', limit: '', icon: '📌', color: '#94A3B8' });

    const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
    const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
    const overallPct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            updateBudget(editingId, { limit: Number(formData.limit) });
        } else {
            addBudget({
                category: formData.category,
                limit: Number(formData.limit),
                spent: 0,
                icon: formData.icon,
                color: formData.color,
            });
        }
        setShowModal(false);
        setEditingId(null);
        setFormData({ category: '', limit: '', icon: '📌', color: '#94A3B8' });
    };

    const startEdit = (budget: typeof budgets[0]) => {
        setEditingId(budget.id);
        setFormData({ category: budget.category, limit: String(budget.limit), icon: budget.icon, color: budget.color });
        setShowModal(true);
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <div>
                    <h1>📊 Ngân sách</h1>
                    <p className={styles.subtitle}>Thiết lập và theo dõi ngân sách hàng tháng</p>
                </div>
                <button className="btn btn-primary" onClick={() => { setEditingId(null); setFormData({ category: '', limit: '', icon: '📌', color: '#94A3B8' }); setShowModal(true); }}>+ Thêm ngân sách</button>
            </div>

            {/* Overview */}
            <div className={styles.overviewCard}>
                <div className={styles.overviewLeft}>
                    <PenguinMascot mood={overallPct > 80 ? 'warning' : overallPct > 50 ? 'think' : 'happy'} size={80} />
                    <div>
                        <span className={styles.overviewLabel}>Tổng quan ngân sách</span>
                        <span className={styles.overviewValues}>
                            {formatCurrency(totalSpent)} / {formatCurrency(totalBudget)}
                        </span>
                    </div>
                </div>
                <div className={styles.overviewRight}>
                    <div className={styles.overviewBar}>
                        <div
                            className={styles.overviewFill}
                            style={{
                                width: `${Math.min(overallPct, 100)}%`,
                                background: overallPct > 80 ? 'var(--accent-expense)' : overallPct > 50 ? 'var(--accent-warning)' : 'var(--primary)',
                            }}
                        />
                    </div>
                    <span className={styles.overviewPct}>{Math.round(overallPct)}% đã sử dụng</span>
                </div>
            </div>

            {/* Budget Grid */}
            <div className={styles.budgetGrid}>
                {budgets.map(budget => {
                    const pct = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;
                    const isOver = pct >= 90;
                    const isWarning = pct >= 70 && pct < 90;
                    return (
                        <div key={budget.id} className={`glass-card ${styles.budgetCard} ${isOver ? styles.over : ''}`}>
                            <div className={styles.budgetHeader}>
                                <div className={styles.budgetIcon} style={{ background: `${budget.color}20` }}>{budget.icon}</div>
                                <div className={styles.budgetMeta}>
                                    <span className={styles.budgetName}>{budget.category}</span>
                                    <span className={styles.budgetLimit}>Giới hạn: {formatCurrency(budget.limit)}</span>
                                </div>
                                <div className={styles.budgetActions}>
                                    <button className={styles.editBtn} onClick={() => startEdit(budget)}>✏️</button>
                                    <button className={styles.delBtn} onClick={() => deleteBudget(budget.id)}>🗑️</button>
                                </div>
                            </div>
                            <div className={styles.budgetProgress}>
                                <div className={styles.progressBar}>
                                    <div
                                        className={styles.progressFill}
                                        style={{
                                            width: `${Math.min(pct, 100)}%`,
                                            background: isOver ? 'var(--accent-expense)' : isWarning ? 'var(--accent-warning)' : budget.color,
                                        }}
                                    >
                                        <span className={styles.pengOnBar}>🐧</span>
                                    </div>
                                </div>
                                <div className={styles.progressInfo}>
                                    <span>{formatCurrency(budget.spent)} đã chi</span>
                                    <span className={isOver ? styles.overPct : ''}>
                                        {Math.round(pct)}%
                                        {isOver && ' ⚠️'}
                                    </span>
                                </div>
                            </div>
                            <div className={styles.budgetRemaining}>
                                {budget.limit - budget.spent > 0 ? (
                                    <span className={styles.remaining}>Còn lại: {formatCurrency(budget.limit - budget.spent)}</span>
                                ) : (
                                    <span className={styles.exceeded}>Vượt: {formatCurrency(budget.spent - budget.limit)}</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingId ? '✏️ Sửa ngân sách' : '📊 Thêm ngân sách'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleSubmit} className="modal-body">
                            {!editingId && (
                                <div className="form-group">
                                    <label className="form-label">Danh mục</label>
                                    <input className="form-input" placeholder="Ví dụ: Ăn uống" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required />
                                </div>
                            )}
                            <div className="form-group">
                                <label className="form-label">Giới hạn ngân sách (VNĐ)</label>
                                <input className="form-input" type="number" placeholder="0" value={formData.limit} onChange={e => setFormData({ ...formData, limit: e.target.value })} required min="1" />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                                <button type="submit" className="btn btn-primary">{editingId ? 'Cập nhật' : 'Thêm'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
