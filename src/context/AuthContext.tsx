'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: { username: string; displayName: string; avatar: string } | null;
    login: (username: string, password: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hardcoded credentials
const VALID_CREDENTIALS = {
    username: 'admin',
    password: 'admin123',
    displayName: 'Penguin Admin',
    avatar: '🐧',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<AuthContextType['user']>(null);

    useEffect(() => {
        // Check localStorage on mount
        const savedAuth = localStorage.getItem('penguinfinance_auth');
        if (savedAuth) {
            try {
                const parsed = JSON.parse(savedAuth);
                setIsAuthenticated(true);
                setUser(parsed);
            } catch {
                localStorage.removeItem('penguinfinance_auth');
            }
        }
        setIsLoading(false);
    }, []);

    const login = useCallback((username: string, password: string): boolean => {
        if (username === VALID_CREDENTIALS.username && password === VALID_CREDENTIALS.password) {
            const userData = {
                username: VALID_CREDENTIALS.username,
                displayName: VALID_CREDENTIALS.displayName,
                avatar: VALID_CREDENTIALS.avatar,
            };
            setIsAuthenticated(true);
            setUser(userData);
            localStorage.setItem('penguinfinance_auth', JSON.stringify(userData));
            return true;
        }
        return false;
    }, []);

    const logout = useCallback(() => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('penguinfinance_auth');
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, isLoading, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
