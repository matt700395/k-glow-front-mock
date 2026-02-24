'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sun, Moon, AlertTriangle, Share2, Home, ArrowLeftRight } from 'lucide-react';
import reportData from '@/data/routes/report_detail.json';

export default function ReportDetailPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [toastVisible, setToastVisible] = useState(false);

    const handleShare = () => {
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3000);
    };

    const { page, view, actions } = reportData;

    return (
        <div
            style={{
                background: 'var(--color-dark)',
                minHeight: '100vh',
                color: '#fff',
                paddingBottom: 60,
            }}
        >
            {/* Premium Hero Header */}
            <div
                style={{
                    background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0f3460 100%)',
                    padding: '48px 24px 40px',
                    textAlign: 'center',
                    borderBottom: '1px solid rgba(212,175,55,0.2)',
                }}
            >
                <div className="container" style={{ maxWidth: 720 }}>
                    {/* Premium badge */}
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '6px 16px',
                            background: 'rgba(212,175,55,0.15)',
                            border: '1px solid var(--color-gold)',
                            borderRadius: 'var(--radius-btn)',
                            marginBottom: 20,
                        }}
                    >
                        <span style={{ color: 'var(--color-gold)', fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '1px' }}>
                            {page.premium_badge}
                        </span>
                    </div>

                    <h1
                        style={{
                            fontSize: 'clamp(1.375rem, 4vw, 2rem)',
                            fontWeight: 800,
                            color: '#fff',
                            lineHeight: 1.3,
                            marginBottom: 14,
                        }}
                    >
                        {page.title}
                    </h1>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
                        for: {page.generated_for}
                    </p>
                </div>
            </div>

            <div className="container" style={{ maxWidth: 720, paddingTop: 40 }}>

                {/* AM Routine */}
                <section style={{ marginBottom: 48 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                        <Sun size={22} color="var(--color-gold)" />
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                            AM ROUTINE
                        </h2>
                    </div>
                    <div className="timeline">
                        {view.am_routine.map((item, index) => (
                            <div key={item.step} className="timeline-item" style={{ marginBottom: 24 }}>
                                {index < view.am_routine.length - 1 && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: 19,
                                            top: 40,
                                            bottom: -24,
                                            width: 2,
                                            background: 'linear-gradient(to bottom, rgba(212,175,55,0.4), rgba(212,175,55,0.1))',
                                        }}
                                    />
                                )}
                                <div className="timeline-badge">{item.step}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                        <span
                                            style={{
                                                fontSize: '0.75rem',
                                                color: 'var(--color-gold)',
                                                fontWeight: 600,
                                                padding: '2px 10px',
                                                background: 'rgba(212,175,55,0.12)',
                                                borderRadius: 'var(--radius-btn)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                            }}
                                        >
                                            {item.category}
                                        </span>
                                        <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.9375rem' }}>
                                            {item.product}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                                        {item.instruction}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Divider */}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 48 }} />

                {/* PM Routine */}
                <section style={{ marginBottom: 48 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                        <Moon size={22} color="#a78bfa" />
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#a78bfa' }}>
                            PM ROUTINE
                        </h2>
                    </div>
                    <div className="timeline">
                        {view.pm_routine.map((item, index) => (
                            <div key={item.step} className="timeline-item" style={{ marginBottom: 24 }}>
                                {index < view.pm_routine.length - 1 && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: 19,
                                            top: 40,
                                            bottom: -24,
                                            width: 2,
                                            background: 'linear-gradient(to bottom, rgba(167,139,250,0.4), rgba(167,139,250,0.1))',
                                        }}
                                    />
                                )}
                                <div className="timeline-badge" style={{ background: '#a78bfa', color: '#fff' }}>
                                    {item.step}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                        <span
                                            style={{
                                                fontSize: '0.75rem',
                                                color: '#a78bfa',
                                                fontWeight: 600,
                                                padding: '2px 10px',
                                                background: 'rgba(167,139,250,0.12)',
                                                borderRadius: 'var(--radius-btn)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                            }}
                                        >
                                            {item.category}
                                        </span>
                                        <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.9375rem' }}>
                                            {item.product}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>
                                        {item.instruction}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Cautions */}
                <section style={{ marginBottom: 48 }}>
                    <div
                        style={{
                            background: 'rgba(249,115,22,0.08)',
                            border: '1.5px solid rgba(249,115,22,0.4)',
                            borderRadius: 'var(--radius-card)',
                            padding: '24px',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                            <AlertTriangle size={18} color="#f97316" />
                            <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#f97316' }}>주의사항</h2>
                        </div>
                        <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                            {view.cautions.map((c, i) => (
                                <li key={i} style={{ display: 'flex', gap: 10, fontSize: '0.875rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                                    <span style={{ color: '#f97316', flexShrink: 0, marginTop: 2 }}>•</span>
                                    {c}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Alternative products */}
                <section style={{ marginBottom: 48 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                        <ArrowLeftRight size={18} color="var(--color-gold)" />
                        <h2 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--color-gold)' }}>대체 제품</h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {view.alternative_products.map((alt, i) => (
                            <div
                                key={i}
                                style={{
                                    background: 'rgba(255,255,255,0.04)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: 'var(--radius-card)',
                                    padding: '20px',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                                    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#cbd5e1' }}>{alt.original}</span>
                                    <span style={{ color: 'var(--color-gold)', fontWeight: 700 }}>→</span>
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>{alt.alternative}</span>
                                </div>
                                <p style={{ marginTop: 8, fontSize: '0.8125rem', color: 'rgba(255,255,255,0.5)' }}>
                                    {alt.reason}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 12 }}>
                    <button
                        className="btn-secondary"
                        onClick={handleShare}
                        style={{ flex: 1, borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}
                    >
                        <Share2 size={16} />
                        {actions.share_label}
                    </button>
                    <button
                        className="btn-primary"
                        onClick={() => router.push('/')}
                        style={{ flex: 1 }}
                    >
                        <Home size={16} />
                        {actions.home_label}
                    </button>
                </div>
            </div>

            {/* Toast */}
            <div
                style={{
                    position: 'fixed',
                    bottom: 32,
                    left: '50%',
                    transform: `translateX(-50%) translateY(${toastVisible ? 0 : 20}px)`,
                    background: '#1a1a1a',
                    color: '#fff',
                    padding: '14px 28px',
                    borderRadius: 'var(--radius-btn)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    boxShadow: 'var(--shadow-lg)',
                    opacity: toastVisible ? 1 : 0,
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                    zIndex: 1000,
                    pointerEvents: 'none',
                    whiteSpace: 'nowrap',
                }}
            >
                🔗 링크가 복사되었습니다!
            </div>
        </div>
    );
}
