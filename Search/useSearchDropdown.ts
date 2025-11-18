// hooks/useSearchDropdown.ts
'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

interface UseSearchDropdownProps {
  onClose?: () => void;
}

export function useSearchDropdown({ onClose }: UseSearchDropdownProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [previewValue, setPreviewValue] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => {
    setIsOpen(false);
    setHighlightedIndex(-1);
    setPreviewValue(null);
    onClose?.();
  }, [onClose]);

  const highlight = useCallback((index: number) => {
    setHighlightedIndex(index);
  }, []);

  const preview = useCallback((value: string | null) => {
    setPreviewValue(value);
  }, []);

  const reset = useCallback(() => {
    setHighlightedIndex(-1);
    setPreviewValue(null);
  }, []);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && e.target instanceof Node) {
        if (!containerRef.current.contains(e.target)) {
          close();
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, close]);

  return {
    isOpen,
    highlightedIndex,
    previewValue,
    containerRef,
    open,
    close,
    highlight,
    preview,
    reset,
    setIsOpen,
  };
}