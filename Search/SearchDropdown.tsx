// components/SearchDropdown.refactored.tsx
'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { HistorySection } from './HistorySection';
import { SuggestionsSection } from './SuggestionsSection';

interface SearchDropdownProps {
  // History
  history: string[];
  onSelectHistory: (item: string) => void;
  onDeleteHistory: (item: string) => void;
  onClearHistory: () => void;
  onPreviewHistory: (item: string) => void;

  // Suggestions
  suggestions: string[];
  onSelectSuggestion: (item: string) => void;
  isLoadingSuggestions?: boolean;

  // State
  highlightedIndex: number;
  longPressedItem: string | null;
  searchValue: string;

  // Handlers
  onCancelLongPress: () => void;
  onTouchStart: (item: string) => () => void;
  onTouchEnd: () => void;
  onMouseEnter: (index: number) => void;
  onMouseLeave: () => void;
}

export function SearchDropdown({
  history,
  onSelectHistory,
  onDeleteHistory,
  onClearHistory,
  onPreviewHistory,
  suggestions,
  onSelectSuggestion,
  isLoadingSuggestions = false,
  highlightedIndex,
  longPressedItem,
  searchValue,
  onCancelLongPress,
  onTouchStart,
  onTouchEnd,
  onMouseEnter,
  onMouseLeave,
}: SearchDropdownProps) {
  const t = useTranslations('search');

  // Filter history based on current search
  const visibleHistory = React.useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (query.length === 0) {
      return history.slice(0, 5);
    }
    return history.filter((h) => h.toLowerCase().includes(query)).slice(0, 5);
  }, [history, searchValue]);

  const visibleSuggestions = suggestions.slice(0, 5);
  const showSuggestions = searchValue.trim().length > 0;

  // Empty state
  if (visibleHistory.length === 0 && visibleSuggestions.length === 0 && !isLoadingSuggestions) {
    return (
      <div className="absolute left-0 right-0 mt-2 bg-white border-2 border-primary/20 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-md">
        <div className="p-3 text-sm text-slate-500 text-center">{t('noRecentSearches')}</div>
      </div>
    );
  }

  return (
    <div
      className="absolute left-0 right-0 mt-2 bg-white border-2 border-primary/20 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-md"
      onMouseLeave={onMouseLeave}
    >
      {/* History Section */}
      <HistorySection
        items={visibleHistory}
        onSelect={onSelectHistory}
        onDelete={onDeleteHistory}
        onClear={onClearHistory}
        onPreview={onPreviewHistory}
        highlightedIndex={highlightedIndex}
        onMouseEnter={onMouseEnter}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        longPressedItem={longPressedItem}
        onCancelLongPress={onCancelLongPress}
      />

      {/* Suggestions Section */}
      {showSuggestions && (
        <SuggestionsSection
          items={visibleSuggestions}
          onSelect={onSelectSuggestion}
          highlightedIndex={highlightedIndex}
          onMouseEnter={onMouseEnter}
          historyCount={visibleHistory.length}
          isLoading={isLoadingSuggestions}
        />
      )}
    </div>
  );
}
