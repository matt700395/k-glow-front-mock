'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useSavedStore } from '@/lib/savedStore';

export default function Header() {
    const savedProducts = useSavedStore((s) => s.savedProducts);
    const savedCount = savedProducts.length;

    return (
        <header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 100,
                background: 'rgba(250, 248, 245, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderBottom: '1px solid rgba(229, 231, 235, 0.6)',
            }}
        >
            <div
                className="container"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: 64,
                }}
            >
                {/* Logo */}
                <Link href="/">
                    <span
                        style={{
                            fontSize: '1.375rem',
                            fontWeight: 800,
                            color: 'var(--color-primary)',
                            letterSpacing: '-0.5px',
                        }}
                    >
                        K-Glow
                    </span>
                </Link>

                {/* Saved icon */}
                <Link href="/saved">
                    <div
                        style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-btn)',
                            border: '1.5px solid var(--color-border)',
                            background: 'var(--color-surface)',
                            transition: 'all var(--transition)',
                            cursor: 'pointer',
                            color: 'var(--color-text-secondary)',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)';
                            (e.currentTarget as HTMLElement).style.color = 'var(--color-primary)';
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)';
                            (e.currentTarget as HTMLElement).style.color = 'var(--color-text-secondary)';
                        }}
                    >
                        <Heart size={17} />
                        <span>Saved</span>
                        {savedCount > 0 && (
                            <span
                                style={{
                                    position: 'absolute',
                                    top: -6,
                                    right: -6,
                                    width: 20,
                                    height: 20,
                                    borderRadius: '50%',
                                    background: 'var(--color-primary)',
                                    color: '#fff',
                                    fontSize: '0.7rem',
                                    fontWeight: 700,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {savedCount}
                            </span>
                        )}
                    </div>
                </Link>
            </div>
        </header>
    );
}
