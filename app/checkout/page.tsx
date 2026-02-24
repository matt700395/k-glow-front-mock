'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Smartphone } from 'lucide-react';
import checkoutData from '@/data/routes/checkout.json';

export default function CheckoutPage() {
    const router = useRouter();
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'toss'>('card');
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const handlePay = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setShowModal(true);
        }, 2000);
    };

    const handleModalConfirm = () => {
        router.push(checkoutData.actions.redirect_path);
    };

    const { product, payment_methods } = checkoutData.view;

    return (
        <>
            <div className="container" style={{ maxWidth: 560, paddingTop: 40, paddingBottom: 60 }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 28, textAlign: 'center' }}>
                    {checkoutData.page.title}
                </h1>

                {/* Product summary box */}
                <div
                    style={{
                        background: 'linear-gradient(135deg, #1A1A2E, #2d2d4e)',
                        borderRadius: 'var(--radius-card)',
                        padding: '28px 24px',
                        color: '#fff',
                        marginBottom: 28,
                    }}
                >
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10 }}>
                        구매 상품
                    </p>
                    <p style={{ fontSize: '1.0625rem', fontWeight: 700, marginBottom: 8 }}>{product.name}</p>
                    <p style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: 20 }}>
                        {product.description}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 16 }}>
                        <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>결제 금액</span>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-gold)' }}>{product.price_usd}</p>
                            <p style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.5)' }}>{product.price_krw}</p>
                        </div>
                    </div>
                </div>

                {/* Payment method tabs */}
                <div style={{ marginBottom: 24 }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        결제 수단
                    </p>
                    <div className="tab-group">
                        <button
                            className={`tab-item ${paymentMethod === 'card' ? 'active' : ''}`}
                            onClick={() => setPaymentMethod('card')}
                        >
                            <CreditCard size={14} style={{ display: 'inline', marginRight: 6 }} />
                            {payment_methods[0].label}
                        </button>
                        <button
                            className={`tab-item ${paymentMethod === 'toss' ? 'active' : ''}`}
                            onClick={() => setPaymentMethod('toss')}
                        >
                            <Smartphone size={14} style={{ display: 'inline', marginRight: 6 }} />
                            {payment_methods[1].label}
                        </button>
                    </div>
                </div>

                {/* Payment form */}
                {paymentMethod === 'card' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="카드 번호 (1234-5678-9012-3456)"
                            maxLength={19}
                        />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                            <input type="text" className="form-input" placeholder="유효기간 (MM/YY)" maxLength={5} />
                            <input type="text" className="form-input" placeholder="CVC" maxLength={3} />
                        </div>
                        <input type="text" className="form-input" placeholder="카드 소유자 이름" />
                    </div>
                ) : (
                    <div
                        style={{
                            background: '#f0fcff',
                            border: '1.5px solid #0ea5e9',
                            borderRadius: 'var(--radius-card)',
                            padding: '24px',
                            textAlign: 'center',
                            marginBottom: 28,
                        }}
                    >
                        <p style={{ fontSize: '2rem', marginBottom: 10 }}>📱</p>
                        <p style={{ fontWeight: 700, color: '#0369a1', marginBottom: 6 }}>토스 앱으로 연결됩니다</p>
                        <p style={{ fontSize: '0.875rem', color: '#0369a1' }}>(테스트 환경 — 실제 결제가 발생하지 않습니다)</p>
                    </div>
                )}

                {/* Pay button */}
                <button
                    className="btn-primary"
                    onClick={handlePay}
                    disabled={loading}
                    style={{ width: '100%', fontSize: '1.0625rem', padding: '18px', marginBottom: 16 }}
                >
                    {loading ? (
                        <>
                            <span className="spinner" style={{ width: 20, height: 20 }} />
                            {checkoutData.actions.loading_message}
                        </>
                    ) : (
                        checkoutData.actions.pay_button_label
                    )}
                </button>

                {/* Test notice */}
                <p
                    style={{
                        textAlign: 'center',
                        fontSize: '0.8125rem',
                        color: 'var(--color-text-muted)',
                        padding: '12px 16px',
                        background: 'var(--color-warning-bg)',
                        borderRadius: 'var(--radius-md)',
                    }}
                >
                    ⚠️ 이것은 테스트 결제입니다. 실제 결제가 발생하지 않습니다.
                </p>
            </div>

            {/* Loading overlay */}
            {loading && (
                <div className="overlay">
                    <div style={{ textAlign: 'center', color: '#fff' }}>
                        <div className="spinner" style={{ width: 48, height: 48, marginBottom: 20 }} />
                        <p style={{ fontSize: '1rem', fontWeight: 600 }}>{checkoutData.actions.loading_message}</p>
                    </div>
                </div>
            )}

            {/* Success modal */}
            {showModal && (
                <div className="overlay" onClick={handleModalConfirm}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <p style={{ fontSize: '3rem', marginBottom: 16 }}>🎉</p>
                        <h2 style={{ fontSize: '1.375rem', fontWeight: 800, marginBottom: 12 }}>
                            {checkoutData.actions.success_message}
                        </h2>
                        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem', marginBottom: 28 }}>
                            프리미엄 루틴 리포트가 준비되었습니다.
                        </p>
                        <button className="btn-primary" onClick={handleModalConfirm} style={{ width: '100%' }}>
                            리포트 보러 가기 →
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
