'use client';

import { useEffect, useRef } from 'react';

interface SnackbarProps {
    message: string;
    show: boolean;
}

export default function Snackbar({ message, show }: SnackbarProps) {
    return (
        <div
            className={`snackbar ${show ? 'show' : ''}`}
            role="status"
            aria-live="polite"
        >
            {message}
        </div>
    );
}

// Hook for easy Snackbar management
export function useSnackbar() {
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showSnackbar = (
        setter: (v: boolean) => void,
        duration = 3000
    ) => {
        setter(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setter(false), duration);
    };

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    return { showSnackbar };
}
