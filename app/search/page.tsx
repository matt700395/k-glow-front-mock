'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import SkeletonCard from '@/components/ui/SkeletonCard';
import Snackbar, { useSnackbar } from '@/components/ui/Snackbar';
import searchData from '@/data/routes/search.json';

function SearchContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const q = searchParams.get('q');
    const [loading, setLoading] = useState(true);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const { showSnackbar } = useSnackbar();

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    if (!q) {
        return (
            <div
                style={{
                    textAlign: 'center',
                    padding: '120px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 20,
                }}
            >
                <p style={{ fontSize: '3rem' }}>🔍</p>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                    아직 찾는 제품이 없어요
                </h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    다른 문장으로 검색해보세요!
                </p>
                <Link href="/" className="btn-primary" style={{ marginTop: 8 }}>
                    홈으로
                </Link>
            </div>
        );
    }

    const handleCardClick = (id: string) => {
        router.push(`/p/${id}`);
    };

    const handleHeartToggle = () => {
        showSnackbar(setSnackbarVisible);
    };

    return (
        <>
            <div className="container page-section">
                {/* Query summary chip */}
                <div style={{ marginBottom: 28 }}>
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '10px 18px',
                            background: 'var(--color-surface)',
                            border: '1.5px solid var(--color-border)',
                            borderRadius: 'var(--radius-btn)',
                            marginBottom: 8,
                        }}
                    >
                        <span style={{ fontSize: '1rem' }}>🔍</span>
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontStyle: 'italic' }}>
                            &ldquo;{q}&rdquo;
                        </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                        <div
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '8px 16px',
                                background: 'var(--color-primary-light)',
                                borderRadius: 'var(--radius-btn)',
                            }}
                        >
                            <span style={{ fontSize: '0.8125rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                                {searchData.view.query_summary}
                            </span>
                        </div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            에 맞는 제품 {searchData.page.result_count}개
                        </span>
                    </div>
                </div>

                {/* Product grid */}
                <div className="grid-2">
                    {loading
                        ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
                        : searchData.view.results.map((product) => (
                            <div
                                key={product.id}
                                onClick={() => handleCardClick(product.id)}
                            >
                                <ProductCard
                                    product={product}
                                    onClick={() => handleCardClick(product.id)}
                                />
                            </div>
                        ))}
                </div>
            </div>

            {/* Floating CTA banner */}
            {!loading && (
                <div
                    style={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(135deg, #1A1A2E, #C9497F)',
                        padding: '20px 24px',
                        zIndex: 50,
                        boxShadow: '0 -4px 20px rgba(0,0,0,0.15)',
                    }}
                >
                    <div
                        className="container"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 16,
                            flexWrap: 'wrap',
                        }}
                    >
                        <div>
                            <p style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', marginBottom: 2 }}>
                                {searchData.view.report_cta.title}
                            </p>
                            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8125rem' }}>
                                {searchData.view.report_cta.description}
                            </p>
                        </div>
                        <Link href="/checkout" className="btn-primary" style={{ whiteSpace: 'nowrap', background: '#fff', color: 'var(--color-primary)', boxShadow: 'none' }}>
                            {searchData.view.report_cta.button_label} {searchData.view.report_cta.price}
                        </Link>
                    </div>
                </div>
            )}

            {/* Bottom padding for floating bar */}
            {!loading && <div style={{ height: 100 }} />}

            <Snackbar message="저장되었습니다 💛" show={snackbarVisible} />
        </>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="container page-section"><div className="grid-2">{Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)}</div></div>}>
            <SearchContent />
        </Suspense>
    );
}
