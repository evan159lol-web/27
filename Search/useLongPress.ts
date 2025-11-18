// hooks/useLongPress.ts
'use client';

import { useState, useRef, useCallback } from 'react';

interface UseLongPressProps {
  delay?: number;
  onLongPress: (item: string) => void;
}

export function useLongPress({ delay = 600, onLongPress }: UseLongPressProps) {
  const [longPressedItem, setLongPressedItem] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const start = useCallback((item: string) => () => {
    clear();
    timerRef.current = window.setTimeout(() => {
      setLongPressedItem(item);
      onLongPress(item);
    }, delay) as unknown as number;
  }, [delay, onLongPress, clear]);

  const end = useCallback(() => {
    clear();
  }, [clear]);

  const cancel = useCallback(() => {
    setLongPressedItem(null);
    clear();
  }, [clear]);

  return {
    longPressedItem,
    start,
    end,
    cancel,
  };
}