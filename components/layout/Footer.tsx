import Link from 'next/link';

export default function Footer() {
    return (
        <footer
            style={{
                borderTop: '1px solid var(--color-border)',
                padding: '28px 0',
                marginTop: 'auto',
                background: 'var(--color-surface)',
            }}
        >
            <div
                className="container"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    textAlign: 'center',
                }}
            >
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    © 2025 K-Glow. All rights reserved.
                </p>
                <Link
                    href="/"
                    style={{
                        fontSize: '0.8125rem',
                        color: 'var(--color-primary)',
                        fontWeight: 600,
                        textDecoration: 'underline',
                        textUnderlineOffset: 3,
                    }}
                >
                    홈으로
                </Link>
            </div>
        </footer>
    );
}
