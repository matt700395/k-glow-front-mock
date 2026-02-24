'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { useSavedStore } from '@/lib/savedStore';

export default function SavedPage() {
    const { savedProducts, remove } = useSavedStore();

    return (
        <div className="container page-section">
            {/* Header */}
            <div style={{ marginBottom: 36 }}>
                <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 6 }}>
                    Saved Products
                </h1>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem' }}>
                    내가 저장한 제품 목록
                </p>
            </div>

            {savedProducts.length === 0 ? (
                /* Empty state */
                <div
                    style={{
                        textAlign: 'center',
                        padding: '80px 24px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 16,
                    }}
                >
                    <div
                        style={{
                            width: 80,
                            height: 80,
                            borderRadius: '50%',
                            background: 'var(--color-primary-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 8,
                        }}
                    >
                        <Heart size={36} color="var(--color-primary)" />
                    </div>
                    <p style={{ fontSize: '1.125rem', fontWeight: 700 }}>저장한 제품이 없어요 💛</p>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem' }}>
                        마음에 드는 제품을 하트로 저장해보세요.
                    </p>
                    <Link href="/" className="btn-primary" style={{ marginTop: 8 }}>
                        제품 탐색하러 가기
                    </Link>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {savedProducts.map((product) => (
                        <div
                            key={product.id}
                            style={{
                                background: 'var(--color-surface)',
                                borderRadius: 'var(--radius-card)',
                                border: '1px solid var(--color-border)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 20,
                                padding: 16,
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'box-shadow var(--transition)',
                            }}
                        >
                            {/* Image */}
                            <Link href={`/p/${product.id}`} style={{ flexShrink: 0 }}>
                                <div
                                    style={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: 'var(--radius-md)',
                                        overflow: 'hidden',
                                        position: 'relative',
                                        background: '#f5f3f0',
                                    }}
                                >
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        sizes="80px"
                                    />
                                </div>
                            </Link>

                            {/* Info */}
                            <Link href={`/p/${product.id}`} style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: 4 }}>{product.brand}</p>
                                <p style={{ fontSize: '0.9375rem', fontWeight: 700, lineHeight: 1.4, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {product.name}
                                </p>
                                <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                                    {product.price}
                                </p>
                            </Link>

                            {/* Remove button */}
                            <button
                                onClick={() => remove(product.id)}
                                style={{
                                    flexShrink: 0,
                                    width: 36,
                                    height: 36,
                                    borderRadius: '50%',
                                    background: '#fee2e2',
                                    color: '#ef4444',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.875rem',
                                    fontWeight: 700,
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition)',
                                }}
                                aria-label="저장 취소"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
