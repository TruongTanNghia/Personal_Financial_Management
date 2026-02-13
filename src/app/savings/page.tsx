'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import PenguinMascot from '@/components/PenguinMascot';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency, formatDate } from '@/data/mockData';
import styles from './savings.module.css';

export default function SavingsPage() {
    return (
        <DashboardLayout>
            <SavingsContent />
        </DashboardLayout>
    );
}

function SavingsContent() {
    const { savingsGoals, addSavingsGoal, updateSavingsGoal, deleteSavingsGoal, totalSavings } = useFinance();
    const [showModal, setShowModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
    const [addAmount, setAddAmount] = useState('');
    const [formData, setFormData] = useState({ name: '', target: '', icon: '🎯', color: '#00D4AA', deadline: '' });

    const handleAddMoney = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedGoal && addAmount) {
            const goal = savingsGoals.find(g => g.id === selectedGoal);
            if (goal) {
                updateSavingsGoal(selectedGoal, { current: goal.current + Number(addAmount) });
            }
        }
        setShowModal(false);
        setAddAmount('');
        setSelectedGoal(null);
    };

    const handleCreateGoal = (e: React.FormEvent) => {
        e.preventDefault();
        addSavingsGoal({
            name: formData.name,
            target: Number(formData.target),
            current: 0,
            icon: formData.icon,
            color: formData.color,
            deadline: formData.deadline,
        });
        setShowAddModal(false);
        setFormData({ name: '', target: '', icon: '🎯', color: '#00D4AA', deadline: '' });
    };

    const targetTotal = savingsGoals.reduce((s, g) => s + g.target, 0);
    const overallPct = targetTotal > 0 ? (totalSavings / targetTotal) * 100 : 0;

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <div>
                    <h1>🎯 Tiết kiệm</h1>
                    <p className={styles.subtitle}>Theo dõi và đạt được mục tiêu tiết kiệm</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>+ Mục tiêu mới</button>
            </div>

            {/* Overview */}
            <div className={styles.overviewCard}>
                <div className={styles.overviewLeft}>
                    <PenguinMascot mood={overallPct > 60 ? 'celebrate' : 'happy'} size={90} />
                </div>
                <div className={styles.overviewRight}>
                    <span className={styles.overviewLabel}>Tổng tiết kiệm</span>
                    <span className={styles.overviewValue}>{formatCurrency(totalSavings)}</span>
                    <div className={styles.overviewBar}>
                        <div className={styles.overviewFill} style={{ width: `${Math.min(overallPct, 100)}%` }}>
                            <span className={styles.pengMarker}>🐧</span>
                        </div>
                    </div>
                    <span className={styles.overviewPct}>{Math.round(overallPct)}% tổng mục tiêu</span>
                </div>
            </div>

            {/* Goals Grid */}
            <div className={styles.goalsGrid}>
                {savingsGoals.map(goal => {
                    const pct = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
                    const completed = pct >= 100;
                    return (
                        <div key={goal.id} className={`glass-card ${styles.goalCard} ${completed ? styles.completed : ''}`}>
                            {completed && <div className={styles.completeBadge}>🎉 Hoàn thành!</div>}

                            <div className={styles.goalHeader}>
                                <div className={styles.goalIcon} style={{ background: `${goal.color}20` }}>{goal.icon}</div>
                                <div className={styles.goalMeta}>
                                    <span className={styles.goalName}>{goal.name}</span>
                                    <span className={styles.goalDeadline}>📅 {formatDate(goal.deadline)}</span>
                                </div>
                                <button className={styles.deleteGoalBtn} onClick={() => deleteSavingsGoal(goal.id)}>✕</button>
                            </div>

                            {/* Penguin climbing illustration */}
                            <div className={styles.climbIllustration}>
                                <div className={styles.mountain}>
                                    <div className={styles.mountainFill} style={{ height: `${Math.min(pct, 100)}%`, background: `linear-gradient(180deg, ${goal.color}, ${goal.color}40)` }}>
                                        <div className={styles.climber}>🐧</div>
                                    </div>
                                    <div className={styles.mountainTop}>🏔️</div>
                                </div>
                                <div className={styles.climbPct}>{Math.round(pct)}%</div>
                            </div>

                            <div className={styles.goalAmounts}>
                                <div>
                                    <span className={styles.amountLabel}>Đã tiết kiệm</span>
                                    <span className={styles.amountValue} style={{ color: goal.color }}>{formatCurrency(goal.current)}</span>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span className={styles.amountLabel}>Mục tiêu</span>
                                    <span className={styles.amountValue}>{formatCurrency(goal.target)}</span>
                                </div>
                            </div>

                            <div className={styles.goalProgress}>
                                <div className={styles.progressBar}>
                                    <div className={styles.progressFill} style={{ width: `${Math.min(pct, 100)}%`, background: goal.color }} />
                                </div>
                            </div>

                            {!completed && (
                                <button
                                    className="btn btn-secondary"
                                    style={{ width: '100%', marginTop: '4px' }}
                                    onClick={() => { setSelectedGoal(goal.id); setShowModal(true); }}
                                >
                                    💰 Thêm tiền tiết kiệm
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Add money modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>💰 Thêm tiền tiết kiệm</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleAddMoney} className="modal-body">
                            <PenguinMascot mood="love" size={60} />
                            <div className="form-group">
                                <label className="form-label">Số tiền (VNĐ)</label>
                                <input className="form-input" type="number" placeholder="0" value={addAmount} onChange={e => setAddAmount(e.target.value)} required min="1" />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Hủy</button>
                                <button type="submit" className="btn btn-primary">Thêm tiết kiệm</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Create goal modal */}
            {showAddModal && (
                <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>🎯 Mục tiêu mới</h3>
                            <button className="modal-close" onClick={() => setShowAddModal(false)}>✕</button>
                        </div>
                        <form onSubmit={handleCreateGoal} className="modal-body">
                            <div className="form-group">
                                <label className="form-label">Tên mục tiêu</label>
                                <input className="form-input" placeholder="Ví dụ: Mua MacBook" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Số tiền mục tiêu (VNĐ)</label>
                                <input className="form-input" type="number" placeholder="0" value={formData.target} onChange={e => setFormData({ ...formData, target: e.target.value })} required min="1" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Icon</label>
                                <select className="form-select" value={formData.icon} onChange={e => setFormData({ ...formData, icon: e.target.value })}>
                                    <option value="🎯">🎯 Mục tiêu</option>
                                    <option value="💻">💻 Công nghệ</option>
                                    <option value="✈️">✈️ Du lịch</option>
                                    <option value="🏠">🏠 Nhà ở</option>
                                    <option value="🚗">🚗 Phương tiện</option>
                                    <option value="🛡️">🛡️ Quỹ khẩn cấp</option>
                                    <option value="💍">💍 Đặc biệt</option>
                                    <option value="📚">📚 Giáo dục</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Hạn đạt mục tiêu</label>
                                <input className="form-input" type="date" value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })} required />
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Hủy</button>
                                <button type="submit" className="btn btn-primary">Tạo mục tiêu</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
