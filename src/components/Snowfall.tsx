'use client';

import React, { useEffect, useState } from 'react';

interface Snowflake {
    id: number;
    x: number;
    size: number;
    delay: number;
    duration: number;
    opacity: number;
}

export default function Snowfall({ count = 30 }: { count?: number }) {
    const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

    useEffect(() => {
        const flakes: Snowflake[] = Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: Math.random() * 6 + 2,
            delay: Math.random() * 10,
            duration: Math.random() * 8 + 8,
            opacity: Math.random() * 0.5 + 0.1,
        }));
        setSnowflakes(flakes);
    }, [count]);

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 0,
            overflow: 'hidden',
        }}>
            {snowflakes.map((flake) => (
                <div
                    key={flake.id}
                    style={{
                        position: 'absolute',
                        left: `${flake.x}%`,
                        top: '-10px',
                        width: `${flake.size}px`,
                        height: `${flake.size}px`,
                        borderRadius: '50%',
                        background: 'white',
                        opacity: flake.opacity,
                        animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
                        boxShadow: `0 0 ${flake.size * 2}px rgba(255,255,255,${flake.opacity})`,
                    }}
                />
            ))}
        </div>
    );
}
