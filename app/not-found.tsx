import Link from 'next/link';

export default function NotFound() {
    return (
        <div
            style={{
                minHeight: 'calc(100vh - 140px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '60px 24px',
                gap: 20,
            }}
        >
            <p style={{ fontSize: '4rem' }}>🔍</p>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>페이지를 찾을 수 없어요.</h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9375rem' }}>
                요청하신 페이지가 존재하지 않거나 이동되었어요.
            </p>
            <Link href="/" className="btn-primary" style={{ marginTop: 8 }}>
                홈으로 돌아가기
            </Link>
        </div>
    );
}
