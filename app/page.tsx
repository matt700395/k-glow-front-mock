'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TypewriterTextarea from '@/components/home/TypewriterTextarea';
import homeData from '@/data/routes/home.json';

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!query.trim()) {
      setError('고민을 입력해주세요 ✏️');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 140px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px',
      }}
    >
      {/* Hero */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 48,
          maxWidth: 640,
        }}
      >
        {/* Accent line */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            background: 'var(--color-primary-light)',
            borderRadius: 'var(--radius-btn)',
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-primary)', fontWeight: 600 }}>
            ✨ AI K-Beauty Recommender
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            fontWeight: 800,
            color: 'var(--color-text-primary)',
            lineHeight: 1.15,
            letterSpacing: '-1.5px',
            marginBottom: 20,
          }}
        >
          {homeData.page.hero_title}
        </h1>
        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.125rem)',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
            fontWeight: 400,
          }}
        >
          {homeData.page.hero_subtitle}
        </p>
      </div>

      {/* Search box */}
      <div style={{ width: '100%', maxWidth: 600 }}>
        <div onKeyDown={handleKeyDown}>
          <TypewriterTextarea
            placeholders={homeData.view.placeholders}
            value={query}
            onChange={(v) => {
              setQuery(v);
              if (error) setError('');
            }}
            error={error}
          />
        </div>

        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={loading}
            style={{ minWidth: 180, fontSize: '1.0625rem', padding: '16px 40px' }}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ width: 20, height: 20 }} />
                분석 중...
              </>
            ) : (
              <>
                {homeData.actions.submit_label} ▶
              </>
            )}
          </button>
        </div>

        {/* Features */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginTop: 40,
          }}
        >
          {['자연어 검색', '추천 근거 표시', '프리미엄 루틴 리포트'].map((f) => (
            <span key={f} className="chip" style={{ fontSize: '0.8125rem' }}>
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
