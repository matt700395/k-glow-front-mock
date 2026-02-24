'use client';

import { useState, useEffect, useRef } from 'react';

interface TypewriterTextareaProps {
    placeholders: string[];
    value: string;
    onChange: (value: string) => void;
    error?: string;
}

export default function TypewriterTextarea({
    placeholders,
    value,
    onChange,
    error,
}: TypewriterTextareaProps) {
    const [displayPlaceholder, setDisplayPlaceholder] = useState('');
    const [phIndex, setPhIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (value) return; // Stop animation when user is typing

        const currentPhrase = placeholders[phIndex];

        const tick = () => {
            if (!deleting) {
                if (charIndex < currentPhrase.length) {
                    setDisplayPlaceholder(currentPhrase.slice(0, charIndex + 1));
                    setCharIndex((c) => c + 1);
                } else {
                    // Pause then delete
                    intervalRef.current = setTimeout(() => {
                        setDeleting(true);
                    }, 1800);
                    return;
                }
            } else {
                if (charIndex > 0) {
                    setDisplayPlaceholder(currentPhrase.slice(0, charIndex - 1));
                    setCharIndex((c) => c - 1);
                } else {
                    setDeleting(false);
                    setPhIndex((i) => (i + 1) % placeholders.length);
                }
            }
        };

        intervalRef.current = setTimeout(tick, deleting ? 40 : 65);
        return () => {
            if (intervalRef.current) clearTimeout(intervalRef.current);
        };
    }, [value, charIndex, deleting, phIndex, placeholders]);

    return (
        <div style={{ position: 'relative' }}>
            <textarea
                className="search-textarea"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={value ? '' : displayPlaceholder || placeholders[0]}
                style={{
                    borderColor: error ? '#ef4444' : undefined,
                }}
            />
            {error && (
                <p
                    style={{
                        marginTop: 8,
                        fontSize: '0.875rem',
                        color: '#ef4444',
                        fontWeight: 500,
                    }}
                >
                    {error}
                </p>
            )}
        </div>
    );
}
