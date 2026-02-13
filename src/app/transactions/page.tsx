'use client';

import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { useFinance } from '@/context/FinanceContext';
import { formatCurrency } from '@/data/mockData';
import styles from './transactions.module.css';

export default function TransactionsPage() {
    return (
        <DashboardLayout>
            <TransactionsContent />
        </DashboardLayout>
    );
}

function TransactionsContent() {
    const { transactions, deleteTransaction } = useFinance();
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
    const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

    const filtered = useMemo(() => {
        let result = [...transactions];
        if (typeFilter !== 'all') result = result.filter(t => t.type === typeFilter);
        if (search) {
            const s = search.toLowerCase();
            result = result.filter(t =>
                t.description.toLowerCase().includes(s) ||
                t.category.toLowerCase().includes(s)
            );
        }
        result.sort((a, b) => {
            const mul = sortDir === 'desc' ? -1 : 1;
            if (sortBy === 'date') return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
            return mul * (a.amount - b.amount);
        });
        return result;
    }, [transactions, search, typeFilter, sortBy, sortDir]);

    const toggleSort = (field: 'date' | 'amount') => {
        if (sortBy === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortBy(field); setSortDir('desc'); }
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <h1>📋 Giao dịch</h1>
                <p className={styles.subtitle}>Tất cả lịch sử giao dịch của bạn ({transactions.length} giao dịch)</p>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.searchBox}>
                    <span>🔍</span>
                    <input
                        className="form-input"
                        placeholder="Tìm kiếm giao dịch..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <div className={styles.filterBtns}>
                    {(['all', 'income', 'expense'] as const).map(type => (
                        <button
                            key={type}
                            className={`${styles.filterBtn} ${typeFilter === type ? styles.active : ''}`}
                            onClick={() => setTypeFilter(type)}
                        >
                            {type === 'all' ? '📋 Tất cả' : type === 'income' ? '📈 Thu nhập' : '💸 Chi tiêu'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className={`glass-card ${styles.tableWrapper}`}>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Loại</th>
                                <th>Danh mục</th>
                                <th>Mô tả</th>
                                <th className={styles.sortable} onClick={() => toggleSort('amount')}>
                                    Số tiền {sortBy === 'amount' && (sortDir === 'desc' ? '↓' : '↑')}
                                </th>
                                <th className={styles.sortable} onClick={() => toggleSort('date')}>
                                    Ngày {sortBy === 'date' && (sortDir === 'desc' ? '↓' : '↑')}
                                </th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className={styles.emptyCell}>
                                        <div className="empty-state">
                                            <div className="empty-state-icon">🐧</div>
                                            <h3>Không tìm thấy giao dịch</h3>
                                            <p>Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map(tx => (
                                    <tr key={tx.id}>
                                        <td>
                                            <span className={`badge ${tx.type === 'income' ? 'badge-income' : 'badge-expense'}`}>
                                                {tx.type === 'income' ? '📈 Thu' : '💸 Chi'}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={styles.catCell}>
                                                <span>{tx.icon}</span> {tx.category}
                                            </span>
                                        </td>
                                        <td>{tx.description}</td>
                                        <td className={tx.type === 'income' ? styles.amIncome : styles.amExpense}>
                                            {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                                        </td>
                                        <td className={styles.dateCell}>{tx.date}</td>
                                        <td>
                                            <button className={styles.delBtn} onClick={() => deleteTransaction(tx.id)} title="Xóa">🗑️</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Stats */}
            <div className={styles.txStats}>
                <div className={styles.txStat}>
                    <span>Tổng thu:</span>
                    <span className={styles.amIncome}>{formatCurrency(filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0))}</span>
                </div>
                <div className={styles.txStat}>
                    <span>Tổng chi:</span>
                    <span className={styles.amExpense}>{formatCurrency(filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0))}</span>
                </div>
                <div className={styles.txStat}>
                    <span>Hiển thị:</span>
                    <span>{filtered.length} giao dịch</span>
                </div>
            </div>
        </div>
    );
}
