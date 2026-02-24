'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Droplets, Shield, ArrowLeft } from 'lucide-react';
import { useSavedStore } from '@/lib/savedStore';
import Snackbar, { useSnackbar } from '@/components/ui/Snackbar';
import productData from '@/data/routes/product_detail.json';

const ingredientIcons: Record<string, React.ReactNode> = {
    '티트리 추출물': <Leaf size={16} />,
    '병풀 추출물': <Shield size={16} />,
    '히알루론산': <Droplets size={16} />,
};

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const { showSnackbar } = useSnackbar();
    const toggle = useSavedStore((s) => s.toggle);
    const isSaved = useSavedStore((s) => s.isSaved(productData.view.id));

    const product = productData.view;

    const handleSave = () => {
        toggle({
            id: product.id,
            name: product.name,
            brand: product.brand,
            image: product.image,
            price: product.price,
        });
        if (!isSaved) showSnackbar(setSnackbarVisible);
    };

    return (
        <>
            <div className="container" style={{ maxWidth: 720, paddingTop: 32, paddingBottom: 120 }}>
                {/* Back link */}
                <Link
                    href="/search"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: '0.875rem',
                        color: 'var(--color-text-secondary)',
                        fontWeight: 500,
                        marginBottom: 28,
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-md)',
                        transition: 'all var(--transition)',
                    }}
                >
                    <ArrowLeft size={16} />
                    {productData.page.back_label}
                </Link>

                {/* Product image */}
                <div
                    style={{
                        width: '60%',
                        maxWidth: 360,
                        margin: '0 auto 36px',
                        borderRadius: 'var(--radius-card)',
                        overflow: 'hidden',
                        position: 'relative',
                        aspectRatio: '1/1',
                        boxShadow: 'var(--shadow-md)',
                        background: '#f5f3f0',
                    }}
                >
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 600px) 80vw, 360px"
                        priority
                    />
                </div>

                {/* Brand & Name */}
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontWeight: 500, letterSpacing: '0.5px', marginBottom: 8 }}>
                    {product.brand}
                </p>
                <h1 style={{ fontSize: 'clamp(1.375rem, 3vw, 1.75rem)', fontWeight: 800, lineHeight: 1.3, marginBottom: 12 }}>
                    {product.name}
                </h1>
                <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 28 }}>
                    {product.price}
                </p>

                {/* Reason box */}
                <div
                    style={{
                        background: 'linear-gradient(135deg, #fdf2f8, #fce7f3)',
                        border: '1.5px solid var(--color-primary)',
                        borderRadius: 'var(--radius-card)',
                        padding: '20px 24px',
                        marginBottom: 28,
                    }}
                >
                    <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>
                        ✅ 왜 추천되었나요?
                    </p>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-primary)', lineHeight: 1.7 }}>
                        {product.reason}
                    </p>
                </div>

                {/* Key Ingredients */}
                <div style={{ marginBottom: 24 }}>
                    <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        핵심 성분
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {product.key_ingredients.map((ing) => (
                            <div
                                key={ing.name}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    padding: '12px 16px',
                                    background: 'var(--color-surface)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                }}
                            >
                                <span style={{ color: 'var(--color-primary)', flexShrink: 0 }}>
                                    {ingredientIcons[ing.name] ?? <Leaf size={16} />}
                                </span>
                                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{ing.name}</span>
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.8125rem', marginLeft: 'auto' }}>
                                    {ing.effect}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Skin type chips */}
                <div style={{ marginBottom: 24 }}>
                    <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        피부 타입
                    </p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {product.skin_types.map((type) => (
                            <span key={type} className="chip">{type}</span>
                        ))}
                    </div>
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                    {product.description}
                </p>
            </div>

            {/* Fixed bottom action bar */}
            <div
                style={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'rgba(250,248,245,0.95)',
                    backdropFilter: 'blur(12px)',
                    borderTop: '1px solid var(--color-border)',
                    padding: '16px 24px',
                    zIndex: 50,
                }}
            >
                <div
                    className="container"
                    style={{ maxWidth: 720, display: 'flex', gap: 12 }}
                >
                    <button
                        className={isSaved ? 'btn-secondary' : 'btn-primary'}
                        onClick={handleSave}
                        style={{ flex: 1 }}
                    >
                        {isSaved ? '저장됨 ✓' : '저장하기 ♡'}
                    </button>
                    <Link href="/checkout" className="btn-primary" style={{ flex: 1, textAlign: 'center' }}>
                        {productData.actions.report_cta_label}
                    </Link>
                </div>
            </div>

            <Snackbar message={productData.actions.snackbar_message} show={snackbarVisible} />
        </>
    );
}
