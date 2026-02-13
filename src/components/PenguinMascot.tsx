'use client';

import React from 'react';

interface PenguinMascotProps {
    mood?: 'happy' | 'sad' | 'warning' | 'celebrate' | 'wave' | 'love' | 'think';
    size?: number;
    className?: string;
    animate?: boolean;
}

export default function PenguinMascot({ mood = 'happy', size = 120, className = '', animate = true }: PenguinMascotProps) {
    const scale = size / 120;

    const getMouthPath = () => {
        switch (mood) {
            case 'happy': case 'celebrate': case 'wave': case 'love':
                return 'M 50 75 Q 60 82 70 75'; // smile
            case 'sad':
                return 'M 50 80 Q 60 73 70 80'; // frown
            case 'warning': case 'think':
                return 'M 52 77 L 68 77'; // neutral
            default:
                return 'M 50 75 Q 60 82 70 75';
        }
    };

    const getEyes = () => {
        if (mood === 'celebrate') {
            return (
                <>
                    <text x="48" y="62" fontSize="8" textAnchor="middle">⭐</text>
                    <text x="72" y="62" fontSize="8" textAnchor="middle">⭐</text>
                </>
            );
        }
        if (mood === 'love') {
            return (
                <>
                    <text x="48" y="62" fontSize="8" textAnchor="middle">❤️</text>
                    <text x="72" y="62" fontSize="8" textAnchor="middle">❤️</text>
                </>
            );
        }
        return (
            <>
                {/* Left eye */}
                <ellipse cx="48" cy="58" rx="4" ry="4.5" fill="#1a1a2e" />
                <ellipse cx="49.5" cy="57" rx="1.5" ry="1.5" fill="white" />
                {/* Right eye */}
                <ellipse cx="72" cy="58" rx="4" ry="4.5" fill="#1a1a2e" />
                <ellipse cx="73.5" cy="57" rx="1.5" ry="1.5" fill="white" />
            </>
        );
    };

    const getAccessory = () => {
        if (mood === 'celebrate') {
            return (
                <g>
                    {/* Party hat */}
                    <polygon points="60,18 50,40 70,40" fill="#FF6B6B" stroke="#FFB347" strokeWidth="1" />
                    <circle cx="60" cy="18" r="3" fill="#FFB347" />
                    {/* Confetti */}
                    <circle cx="30" cy="30" r="2" fill="#4ECB71" opacity="0.8">
                        <animate attributeName="cy" values="30;110" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="90" cy="25" r="2" fill="#FF6B6B" opacity="0.8">
                        <animate attributeName="cy" values="25;110" dur="1.8s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                    <rect x="100" y="20" width="3" height="3" fill="#6C63FF" opacity="0.8" rx="0.5">
                        <animate attributeName="cy" values="20;110" dur="2.2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0" dur="2.2s" repeatCount="indefinite" />
                    </rect>
                </g>
            );
        }
        if (mood === 'warning') {
            return (
                <g>
                    {/* Warning sign */}
                    <text x="95" y="45" fontSize="18">⚠️</text>
                </g>
            );
        }
        if (mood === 'think') {
            return (
                <g>
                    {/* Thought bubble */}
                    <circle cx="95" cy="35" r="12" fill="rgba(255,255,255,0.9)" />
                    <circle cx="85" cy="48" r="5" fill="rgba(255,255,255,0.7)" />
                    <circle cx="80" cy="55" r="3" fill="rgba(255,255,255,0.5)" />
                    <text x="95" y="39" fontSize="10" textAnchor="middle">💰</text>
                </g>
            );
        }
        return null;
    };

    const animationClass = animate ? (
        mood === 'celebrate' ? 'animate-bounce' :
            mood === 'wave' ? 'animate-wave' :
                mood === 'happy' ? 'animate-float' : ''
    ) : '';

    return (
        <div className={`${className} ${animationClass}`} style={{ display: 'inline-block' }}>
            <svg viewBox="0 0 120 120" width={size} height={size} style={{ transform: `scale(${scale / scale})` }}>
                {/* Body shadow */}
                <ellipse cx="60" cy="108" rx="30" ry="6" fill="rgba(0,0,0,0.2)" />

                {/* Body - dark */}
                <ellipse cx="60" cy="70" rx="32" ry="38" fill="#2D2D3F" />

                {/* Belly - white */}
                <ellipse cx="60" cy="73" rx="22" ry="30" fill="#E8E8F0" />

                {/* Head */}
                <circle cx="60" cy="48" r="25" fill="#2D2D3F" />

                {/* Face - white area */}
                <ellipse cx="60" cy="55" rx="18" ry="16" fill="white" />

                {/* Eyes */}
                {getEyes()}

                {/* Beak */}
                <path d="M 55 65 L 60 72 L 65 65 Z" fill="#FFB347" />

                {/* Mouth */}
                <path d={getMouthPath()} fill="none" stroke="#2D2D3F" strokeWidth="1.5" strokeLinecap="round" />

                {/* Blush */}
                <ellipse cx="42" cy="64" rx="5" ry="3" fill="rgba(255, 107, 107, 0.3)" />
                <ellipse cx="78" cy="64" rx="5" ry="3" fill="rgba(255, 107, 107, 0.3)" />

                {/* Left wing */}
                <ellipse cx="28" cy="72" rx="10" ry="20" fill="#2D2D3F" transform="rotate(-10, 28, 72)">
                    {mood === 'wave' && animate && (
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            values="-10 28 72; -40 28 62; -10 28 72"
                            dur="1s"
                            repeatCount="indefinite"
                        />
                    )}
                </ellipse>

                {/* Right wing */}
                <ellipse cx="92" cy="72" rx="10" ry="20" fill="#2D2D3F" transform="rotate(10, 92, 72)">
                    {mood === 'wave' && animate && (
                        <animateTransform
                            attributeName="transform"
                            type="rotate"
                            values="10 92 72; 40 92 62; 10 92 72"
                            dur="1s"
                            repeatCount="indefinite"
                        />
                    )}
                </ellipse>

                {/* Feet */}
                <ellipse cx="48" cy="106" rx="10" ry="4" fill="#FFB347" />
                <ellipse cx="72" cy="106" rx="10" ry="4" fill="#FFB347" />

                {/* Crown/hat area */}
                <ellipse cx="60" cy="28" rx="10" ry="5" fill="#2D2D3F" />

                {/* Accessories based on mood */}
                {getAccessory()}
            </svg>
        </div>
    );
}
