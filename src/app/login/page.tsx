'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import PenguinMascot from '@/components/PenguinMascot';
import Snowfall from '@/components/Snowfall';
import styles from './login.module.css';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isShaking, setIsShaking] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { login, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            router.push('/dashboard');
        }
    }, [isAuthenticated, isLoading, router]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!username || !password) {
            setError('Vui lòng nhập đầy đủ thông tin! 🐧');
            triggerShake();
            return;
        }

        const success = login(username, password);
        if (success) {
            setIsSuccess(true);
            setTimeout(() => router.push('/dashboard'), 1000);
        } else {
            setError('Sai tên đăng nhập hoặc mật khẩu! 😢');
            triggerShake();
        }
    };

    const triggerShake = () => {
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 600);
    };

    if (isLoading) return null;

    return (
        <div className={styles.loginPage}>
            <Snowfall count={40} />

            {/* Background orbs */}
            <div className={styles.orb1} />
            <div className={styles.orb2} />
            <div className={styles.orb3} />

            <div className={styles.loginContainer}>
                {/* Left side - Branding */}
                <div className={styles.brandingSide}>
                    <div className={styles.brandingContent}>
                        <PenguinMascot
                            mood={isSuccess ? 'celebrate' : error ? 'sad' : 'wave'}
                            size={180}
                        />
                        <h1 className={styles.brandTitle}>PenguinFinance</h1>
                        <p className={styles.brandDesc}>
                            Quản lý tài chính thông minh cùng chú Penguin 🐧
                        </p>
                        <div className={styles.features}>
                            <div className={styles.featureItem}>
                                <span>📊</span> Theo dõi thu chi
                            </div>
                            <div className={styles.featureItem}>
                                <span>🎯</span> Mục tiêu tiết kiệm
                            </div>
                            <div className={styles.featureItem}>
                                <span>📈</span> Báo cáo chi tiết
                            </div>
                            <div className={styles.featureItem}>
                                <span>🔒</span> Bảo mật an toàn
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right side - Login form */}
                <div className={styles.formSide}>
                    <form onSubmit={handleSubmit} className={`${styles.loginForm} ${isShaking ? styles.shake : ''}`}>
                        <div className={styles.formHeader}>
                            <h2>Đăng nhập</h2>
                            <p>Chào mừng bạn trở lại! 👋</p>
                        </div>

                        {error && (
                            <div className={styles.errorMsg}>
                                {error}
                            </div>
                        )}

                        {isSuccess && (
                            <div className={styles.successMsg}>
                                Đăng nhập thành công! Đang chuyển hướng... 🎉
                            </div>
                        )}

                        <div className="form-group">
                            <label className="form-label">Tên đăng nhập</label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}>🐧</span>
                                <input
                                    type="text"
                                    className={`form-input ${styles.loginInput}`}
                                    placeholder="Nhập tên đăng nhập"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    autoComplete="username"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Mật khẩu</label>
                            <div className={styles.inputWrapper}>
                                <span className={styles.inputIcon}>🔑</span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className={`form-input ${styles.loginInput}`}
                                    placeholder="Nhập mật khẩu"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className={styles.showPwBtn}
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={`btn btn-primary ${styles.loginBtn}`}
                            disabled={isSuccess}
                        >
                            {isSuccess ? '🎉 Thành công!' : '🐧 Đăng nhập'}
                        </button>

                        <div className={styles.hint}>
                            <span>💡</span> Demo: <strong>admin</strong> / <strong>admin123</strong>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
