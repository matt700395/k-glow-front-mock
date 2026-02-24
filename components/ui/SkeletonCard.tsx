export default function SkeletonCard() {
    return (
        <div
            className="card"
            style={{ overflow: 'hidden', pointerEvents: 'none' }}
        >
            {/* Image placeholder */}
            <div
                className="skeleton"
                style={{ width: '100%', aspectRatio: '1/1' }}
            />
            {/* Content placeholder */}
            <div style={{ padding: '16px 16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="skeleton" style={{ height: 12, width: '40%', borderRadius: 6 }} />
                <div className="skeleton" style={{ height: 16, width: '80%', borderRadius: 6 }} />
                <div className="skeleton" style={{ height: 14, width: '30%', borderRadius: 6 }} />
                <div className="skeleton" style={{ height: 36, width: '100%', borderRadius: 8, marginTop: 4 }} />
            </div>
        </div>
    );
}
