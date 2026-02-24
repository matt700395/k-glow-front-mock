'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { useSavedStore } from '@/lib/savedStore';

export interface Product {
    id: string;
    name: string;
    brand: string;
    image: string;
    price: string;
    reason?: string;
}

interface ProductCardProps {
    product: Product;
    onClick?: () => void;
    showRemove?: boolean;
    onRemove?: () => void;
}

export default function ProductCard({
    product,
    onClick,
    showRemove,
    onRemove,
}: ProductCardProps) {
    const toggle = useSavedStore((s) => s.toggle);
    const isSaved = useSavedStore((s) => s.isSaved(product.id));

    const handleHeartClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggle(product);
    };

    return (
        <div
            className="card"
            onClick={onClick}
            style={{ cursor: onClick ? 'pointer' : 'default', position: 'relative' }}
        >
            {/* Remove button (saved page) */}
            {showRemove && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemove?.();
                    }}
                    style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        zIndex: 10,
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: 'rgba(0,0,0,0.5)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background var(--transition)',
                    }}
                    aria-label="저장 취소"
                >
                    ✕
                </button>
            )}

            {/* Thumbnail */}
            <div
                style={{
                    width: '100%',
                    aspectRatio: '1/1',
                    background: '#f5f3f0',
                    overflow: 'hidden',
                    position: 'relative',
                }}
            >
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 600px) 100vw, 50vw"
                />
            </div>

            {/* Content */}
            <div style={{ padding: '16px 16px 20px' }}>
                <p
                    style={{
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: 'var(--color-text-secondary)',
                        textTransform: 'lowercase',
                        letterSpacing: '0.5px',
                        marginBottom: 4,
                    }}
                >
                    {product.brand}
                </p>
                <p
                    style={{
                        fontSize: '0.9375rem',
                        fontWeight: 700,
                        color: 'var(--color-text-primary)',
                        lineHeight: 1.4,
                        marginBottom: 8,
                    }}
                >
                    {product.name}
                </p>
                <p
                    style={{
                        fontSize: '0.9375rem',
                        fontWeight: 600,
                        color: 'var(--color-primary)',
                        marginBottom: product.reason ? 10 : 0,
                    }}
                >
                    {product.price}
                </p>

                {/* Reason */}
                {product.reason && (
                    <p
                        style={{
                            fontSize: '0.8125rem',
                            color: 'var(--color-text-secondary)',
                            fontStyle: 'italic',
                            lineHeight: 1.5,
                            borderTop: '1px solid var(--color-border)',
                            paddingTop: 10,
                            marginBottom: 12,
                        }}
                    >
                        {product.reason}
                    </p>
                )}

                {/* Heart button */}
                {!showRemove && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                            onClick={handleHeartClick}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 36,
                                height: 36,
                                borderRadius: '50%',
                                background: isSaved ? 'var(--color-primary-light)' : 'var(--color-bg)',
                                border: '1.5px solid',
                                borderColor: isSaved ? 'var(--color-primary)' : 'var(--color-border)',
                                transition: 'all var(--transition)',
                                cursor: 'pointer',
                            }}
                            aria-label={isSaved ? '저장 취소' : '저장하기'}
                        >
                            <Heart
                                size={16}
                                fill={isSaved ? 'var(--color-primary)' : 'none'}
                                color={isSaved ? 'var(--color-primary)' : 'var(--color-text-secondary)'}
                            />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
