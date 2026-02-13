'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
    Transaction,
    Budget,
    SavingsGoal,
    IncomeSource,
    initialTransactions,
    initialBudgets,
    initialSavingsGoals,
    initialIncomeSources,
} from '@/data/mockData';

interface FinanceContextType {
    // Data
    transactions: Transaction[];
    budgets: Budget[];
    savingsGoals: SavingsGoal[];
    incomeSources: IncomeSource[];

    // Computed
    totalBalance: number;
    totalIncome: number;
    totalExpenses: number;
    totalSavings: number;

    // Actions
    addTransaction: (tx: Omit<Transaction, 'id'>) => void;
    deleteTransaction: (id: string) => void;
    addBudget: (budget: Omit<Budget, 'id'>) => void;
    updateBudget: (id: string, updates: Partial<Budget>) => void;
    deleteBudget: (id: string) => void;
    addSavingsGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
    updateSavingsGoal: (id: string, updates: Partial<SavingsGoal>) => void;
    deleteSavingsGoal: (id: string) => void;
    addIncomeSource: (source: Omit<IncomeSource, 'id'>) => void;
    deleteIncomeSource: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const STORAGE_KEY = 'penguinfinance_data';

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function FinanceProvider({ children }: { children: React.ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
    const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>(initialSavingsGoals);
    const [incomeSources, setIncomeSources] = useState<IncomeSource[]>(initialIncomeSources);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const data = JSON.parse(saved);
                if (data.transactions) setTransactions(data.transactions);
                if (data.budgets) setBudgets(data.budgets);
                if (data.savingsGoals) setSavingsGoals(data.savingsGoals);
                if (data.incomeSources) setIncomeSources(data.incomeSources);
            }
        } catch {
            // Use default data
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage
    useEffect(() => {
        if (!isLoaded) return;
        const data = { transactions, budgets, savingsGoals, incomeSources };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, [transactions, budgets, savingsGoals, incomeSources, isLoaded]);

    // Computed values
    const totalIncome = useMemo(
        () => transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
        [transactions]
    );

    const totalExpenses = useMemo(
        () => transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
        [transactions]
    );

    const totalBalance = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);

    const totalSavings = useMemo(
        () => savingsGoals.reduce((sum, g) => sum + g.current, 0),
        [savingsGoals]
    );

    // Transaction actions
    const addTransaction = useCallback((tx: Omit<Transaction, 'id'>) => {
        const newTx: Transaction = { ...tx, id: generateId() };
        setTransactions(prev => [newTx, ...prev]);

        // Update budget spent if it's an expense
        if (tx.type === 'expense') {
            setBudgets(prev =>
                prev.map(b =>
                    b.category === tx.category ? { ...b, spent: b.spent + tx.amount } : b
                )
            );
        }
    }, []);

    const deleteTransaction = useCallback((id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    }, []);

    // Budget actions
    const addBudget = useCallback((budget: Omit<Budget, 'id'>) => {
        setBudgets(prev => [...prev, { ...budget, id: generateId() }]);
    }, []);

    const updateBudget = useCallback((id: string, updates: Partial<Budget>) => {
        setBudgets(prev => prev.map(b => (b.id === id ? { ...b, ...updates } : b)));
    }, []);

    const deleteBudget = useCallback((id: string) => {
        setBudgets(prev => prev.filter(b => b.id !== id));
    }, []);

    // Savings actions
    const addSavingsGoal = useCallback((goal: Omit<SavingsGoal, 'id'>) => {
        setSavingsGoals(prev => [...prev, { ...goal, id: generateId() }]);
    }, []);

    const updateSavingsGoal = useCallback((id: string, updates: Partial<SavingsGoal>) => {
        setSavingsGoals(prev => prev.map(g => (g.id === id ? { ...g, ...updates } : g)));
    }, []);

    const deleteSavingsGoal = useCallback((id: string) => {
        setSavingsGoals(prev => prev.filter(g => g.id !== id));
    }, []);

    // Income source actions
    const addIncomeSource = useCallback((source: Omit<IncomeSource, 'id'>) => {
        setIncomeSources(prev => [...prev, { ...source, id: generateId() }]);
    }, []);

    const deleteIncomeSource = useCallback((id: string) => {
        setIncomeSources(prev => prev.filter(s => s.id !== id));
    }, []);

    return (
        <FinanceContext.Provider
            value={{
                transactions, budgets, savingsGoals, incomeSources,
                totalBalance, totalIncome, totalExpenses, totalSavings,
                addTransaction, deleteTransaction,
                addBudget, updateBudget, deleteBudget,
                addSavingsGoal, updateSavingsGoal, deleteSavingsGoal,
                addIncomeSource, deleteIncomeSource,
            }}
        >
            {children}
        </FinanceContext.Provider>
    );
}

export function useFinance() {
    const context = useContext(FinanceContext);
    if (!context) throw new Error('useFinance must be used within FinanceProvider');
    return context;
}
