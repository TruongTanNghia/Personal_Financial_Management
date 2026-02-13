'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency, CATEGORIES } from '@/data/mockData';
import styles from './income.module.css';

export default function IncomePage() {
    return (
        <DashboardLayout>
            <IncomeContent />
        </DashboardLayout>
    );
}

function IncomeContent() {
    const { transactions, incomeSources, addTransaction, totalIncome, addIncomeSource, deleteIncomeSource } = useFinance();
    const [showModal, setShowModal] = useState(false);
    const [showSourceModal, setShowSourceModal] = useState(false);
    const [showCelebrate, setShowCelebrate] = useState(false);
    const [formData, setFormData] = useState({ category: 'Lương', description: '', amount: '' });
    const [sourceForm, setSourceForm] = useState({ name: '', amount: '', frequency: 'Hàng tháng', icon: '💰', color: '#4ECB71' });

    const incomeTransactions = transactions
        .filter(t => t.type === 'income')
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const handleAddIncome = (e: React.FormEvent) => {
        e.preventDefault();
        const cat = CATEGORIES.income.find(c => c.name === formData.category);
        addTransaction({
            type: 'income',
            category: formData.category,
            description: formData.description,
            amount: Number(formData.amount),
            date: new Date().toISOString().split('T')[0],
            icon: cat?.icon || '💰',
        });
        setShowModal(false);
        setFormData({ category: 'Lương', description: '', amount: '' });
        setShowCelebrate(true);
        setTimeout(() => setShowCelebrate(false), 2500);
    };

    const handleAddSource = (e: React.FormEvent) => {
        e.preventDefault();
        addIncomeSource({
            name: sourceForm.name,
            amount: Number(sourceForm.amount),
            frequency: sourceForm.frequency,
            icon: sourceForm.icon,
            color: sourceForm.color,
        });
        setShowSourceModal(false);
        setSourceForm({ name: '', amount: '', frequency: 'Hàng tháng', icon: '💰', color: '#4ECB71' });
    };

    // Monthly income chart data
    const monthlyIncome: Record<string, number> = {};
    incomeTransactions.forEach(t => {
        const month = t.date.substring(0, 7);
        monthlyIncome[month] = (monthlyIncome[month] || 0) + t.amount;
    });
    const months = Object.entries(monthlyIncome).slice(0, 6);
    const maxIncome = Math.max(...months.map(([, v]) => v), 1);

    return (
        <div className={styles.page}>
            {/* Celebrate penguin */}
            {showCelebrate && (
                <div className={styles.celebrateOverlay}>
                    <PenguinMascot mood="celebrate" size={150} />
                    <p>Thu nhập đã được thêm! 🎉</p>
                </div>
            )}

            <div className={styles.pageHeader}>
                <div>
                    <h1>💰 Thu nhập</h1>
                    <p className={styles.subtitle}>Quản lý nguồn thu nhập của bạn</p>
                </div>
                <div className={styles.headerActions}>
                    <button className="btn btn-secondary" onClick={() => setShowSourceModal(true)}>+ Nguồn thu</button>
                    <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Thêm thu nhập</button>
                </div>
            </div>

            {/* Total income card */}
            <div className={styles.totalCard}>
                <div className={styles.totalInfo}>
                    <span className={styles.totalLabel}>Tổng thu nhập</span>
                    <span className={styles.totalValue}>{formatCurrency(totalIncome)}</span>
                </div>
                <PenguinMascot mood="love" size={70} />
            </div>

            {/* Income Sources */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>📊 Nguồn thu nhập</h3>
                <div className={styles.sourcesGrid}>
                    {incomeSources.map(source => (
                        <div key={source.id} className={`glass-card ${styles.sourceCard}`}>
                            <div className={styles.sourceIcon} style={{ background: `${source.color}20` }}>
                                {source.icon}
                            </div>
                            <div className={styles.sourceInfo}>
                                <span className={styles.sourceName}>{source.name}</span>
                                <span className={styles.sourceFreq}>{source.frequency}</span>
                            </div>
                            <span className={styles.sourceAmount}>{formatCurrency(source.amount)}</span>
                            <button className={styles.deleteBtn} onClick={() => deleteIncomeSource(source.id)}>✕</button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Income Bar Chart */}
            {months.length > 0 && (
                <div className={`glass-card ${styles.chartSection}`}>
                    <h3 className={styles.sectionTitle}>📈 Thu nhập theo tháng</h3>
                    <div className={styles.barChart}>
                        {months.map(([month, amount]) => (
                            <div key={month} className={styles.barItem}>
                                <div className={styles.barWrapper}>
                                    <div
                                        className={styles.bar}
                                        style={{ height: `${(amount / maxIncome) * 100}%` }}
                                    />
                                </div>
                                <span className={styles.barLabel}>{month}</span>
                                <span className={styles.barValue}>{formatCurrency(amount)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Recent Income */}
            <div className={`glass-card ${styles.listSection}`}>
                <h3 className={styles.sectionTitle}>📋 Lịch sử thu nhập</h3>
                <div className={styles.transactionList}>
                    {incomeTransactions.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-icon">🐧</div>
                            <h3>Chưa có thu nhập nào</h3>
                            <p>Hãy thêm khoản thu nhập đầu tiên!</p>
                        </div>
                    ) : (
                        incomeTransactions.map(tx => (
                            <div key={tx.id} className={styles.txItem}>
                                <div className={styles.txIcon}>{tx.icon}</div>
                                <div className={styles.txInfo}>
                                    <span className={styles.txDesc}>{tx.description}</span>
                                    <span className={styles.txCat}>{tx.category} • {tx.date}</span>
                                </div>
                                <span className={styles.txAmount}>+{formatCurrency(tx.amount)}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Add Income Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>💰 Thêm thu nhập</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleAddIncome} className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Danh mục</label>
                                <select className="form-select" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    {CATEGORIES.income.map(c => (
                                        <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Mô tả</label>
                                <input className="form-input" placeholder="Ví dụ: Lương tháng 2" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Số tiền (VNĐ)</label>
                                <input className="form-input" type="number" placeholder="0" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} required min="1" />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                                <button type="submit" className="btn btn-primary">Thêm thu nhập</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Source Modal */}
            {showSourceModal && (
                <div className="modal-overlay" onClick={() => setShowSourceModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>📊 Thêm nguồn thu</h3>
                            <button className="modal-close" onClick={() => setShowSourceModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleAddSource} className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Tên nguồn thu</label>
                                <input className="form-input" placeholder="Ví dụ: Lương chính" value={sourceForm.name} onChange={e => setSourceForm({ ...sourceForm, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Số tiền (VNĐ)</label>
                                <input className="form-input" type="number" placeholder="0" value={sourceForm.amount} onChange={e => setSourceForm({ ...sourceForm, amount: e.target.value })} required min="1" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Tần suất</label>
                                <select className="form-select" value={sourceForm.frequency} onChange={e => setSourceForm({ ...sourceForm, frequency: e.target.value })}>
                                    <option value="Hàng tháng">Hàng tháng</option>
                                    <option value="Hàng tuần">Hàng tuần</option>
                                    <option value="Hàng quý">Hàng quý</option>
                                    <option value="Hàng năm">Hàng năm</option>
                                    <option value="Không cố định">Không cố định</option>
                                </select>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowSourceModal(false)}>Hủy</button>
                                <button type="submit" className="btn btn-primary">Thêm nguồn thu</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
