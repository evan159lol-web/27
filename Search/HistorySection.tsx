// components/HistorySection.tsx
'use client';

import React from 'react';
import { Clock, X, Trash2, ArrowUpLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface HistorySectionProps {
  items: string[];
  onSelect: (item: string) => void;
  onDelete: (item: string) => void;
  onClear: () => void;
  onPreview: (item: string) => void;
  highlightedIndex: number;
  onMouseEnter: (index: number) => void;
  onTouchStart: (item: string) => () => void;
  onTouchEnd: () => void;
  longPressedItem: string | null;
  onCancelLongPress: () => void;
}

export function HistorySection({
  items,
  onSelect,
  onDelete,
  onClear,
  onPreview,
  highlightedIndex,
  onMouseEnter,
  onTouchStart,
  onTouchEnd,
  longPressedItem,
  onCancelLongPress,
}: HistorySectionProps) {
  const t = useTranslations('search');

  if (items.length === 0) {
    return null;
  }

  return (
    <>
      {/* Header */}
      <div className="px-4 py-2 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-600" />
          <span className="text-xs font-semibold uppercase text-slate-600">
            {t('recentSearches')}
          </span>
        </div>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation();
            onClear();
          }}
          className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
          aria-label={t('clearHistory')}
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">{t('clear')}</span>
        </button>
      </div>

      {/* Items */}
      <ul className="max-h-60 overflow-y-auto">
        {items.map((item, idx) => (
          <li key={`history-${item}-${idx}`}>
            {longPressedItem === item ? (
              // Delete confirmation
              <div className="w-full flex items-center justify-between px-4 py-3 bg-red-50 border-l-4 border-red-500">
                <div className="flex-1 text-sm text-red-700 font-medium">{t('deleteSearch')}</div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      onDelete(item);
                      onCancelLongPress();
                    }}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors"
                  >
                    {t('delete')}
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={onCancelLongPress}
                    className="bg-white border border-slate-300 px-3 py-1 rounded-lg text-sm hover:bg-slate-50 transition-colors"
                  >
                    {t('cancel')}
                  </button>
                </div>
              </div>
            ) : (
              // Normal item
              <div
                role="button"
                tabIndex={0}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onSelect(item)}
                onMouseEnter={() => onMouseEnter(idx)}
                onTouchStart={onTouchStart(item)}
                onTouchEnd={onTouchEnd}
                onTouchMove={onTouchEnd}
                className={`group w-full flex items-center justify-between gap-2 px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors ${
                  highlightedIndex === idx ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span className="text-sm text-slate-700 truncate" title={item}>
                    {item}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreview(item);
                    }}
                    className="p-1 text-slate-400 hover:text-blue-500 transition-colors"
                    aria-label={`${t('preview')} ${item}`}
                  >
                    <ArrowUpLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-all"
                    aria-label={`${t('delete')} ${item}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
