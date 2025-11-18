// components/SuggestionsSection.tsx
'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface SuggestionsSectionProps {
  items: string[];
  onSelect: (item: string) => void;
  highlightedIndex: number;
  onMouseEnter: (index: number) => void;
  historyCount: number;
  isLoading?: boolean;
}

export function SuggestionsSection({
  items,
  onSelect,
  highlightedIndex,
  onMouseEnter,
  historyCount,
  isLoading = false,
}: SuggestionsSectionProps) {
  const t = useTranslations('search');

  if (items.length === 0 && !isLoading) {
    return null;
  }

  return (
    <div className={historyCount > 0 ? 'border-t-2 border-primary/10' : ''}>
      {/* Header */}
      <div className="px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-500" />
          <span className="text-xs font-semibold uppercase text-slate-600">{t('suggestions')}</span>
        </div>
      </div>

      {/* Loading state */}
      {isLoading && <div className="p-3 text-sm text-slate-500 text-center">{t('loading')}</div>}

      {/* Items */}
      {!isLoading && items.length > 0 && (
        <ul className="max-h-60 overflow-y-auto">
          {items.map((item, idx) => {
            const combinedIndex = historyCount + idx;
            return (
              <li key={`suggestion-${item}-${idx}`}>
                <div
                  role="button"
                  tabIndex={0}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onSelect(item)}
                  onMouseEnter={() => onMouseEnter(combinedIndex)}
                  className={`w-full flex items-center gap-2 px-4 py-3 hover:bg-purple-50 cursor-pointer transition-colors ${
                    highlightedIndex === combinedIndex ? 'bg-purple-50' : ''
                  }`}
                >
                  <Star className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                  <span className="text-sm text-slate-700 truncate" title={item}>
                    {item}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* No suggestions */}
      {!isLoading && items.length === 0 && (
        <div className="p-3 text-sm text-slate-500 text-center">{t('noSuggestions')}</div>
      )}
    </div>
  );
}
