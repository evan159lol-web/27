// hooks/useSearchKeyboard.ts
'use client';

import { useCallback } from 'react';

interface UseSearchKeyboardProps {
  items: string[];
  highlightedIndex: number;
  isDropdownOpen: boolean;
  onHighlight: (index: number) => void;
  onPreview: (value: string) => void;
  onSelect: (item: string) => void;
  onSearch: () => void;
  onClose: () => void;
  onOpen: () => void;
}

export function useSearchKeyboard({
  items,
  highlightedIndex,
  isDropdownOpen,
  onHighlight,
  onPreview,
  onSelect,
  onSearch,
  onClose,
  onOpen,
}: UseSearchKeyboardProps) {
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // Enter - Select highlighted or search
    if (e.key === 'Enter') {
      e.preventDefault();
      
      if (isDropdownOpen && highlightedIndex >= 0 && highlightedIndex < items.length) {
        onSelect(items[highlightedIndex]);
      } else {
        onSearch();
      }
      return;
    }

    // Arrow Down - Navigate down
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      onOpen();
      
      const nextIndex = highlightedIndex < items.length - 1 ? highlightedIndex + 1 : 0;
      onHighlight(nextIndex);
      
      if (items[nextIndex]) {
        onPreview(items[nextIndex]);
      }
      return;
    }

    // Arrow Up - Navigate up
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      onOpen();
      
      const nextIndex = highlightedIndex > 0 ? highlightedIndex - 1 : Math.max(0, items.length - 1);
      onHighlight(nextIndex);
      
      if (items[nextIndex]) {
        onPreview(items[nextIndex]);
      }
      return;
    }

    // Escape - Close dropdown
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
  }, [items, highlightedIndex, isDropdownOpen, onHighlight, onPreview, onSelect, onSearch, onClose, onOpen]);

  return { handleKeyDown };
}