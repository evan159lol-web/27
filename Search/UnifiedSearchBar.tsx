// components/UnifiedSearchBar.refactored.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchHistory } from '@/Components/Search/useSearchHistory';
import { useSearchSuggestions } from '@/app/redux/features/searchHistory/useSearchSuggestions';
import { useSearchInput } from './useSearchInput';
import { useSearchDropdown } from './useSearchDropdown';
import { useSearchKeyboard } from './useSearchKeyboard';
import { useLongPress } from './useLongPress';
import { SearchInput } from './SearchInput';
import { SearchDropdown } from './SearchDropdown';

interface UnifiedSearchBarProps {
  // Controlled value
  value?: string;
  onChange?: (value: string) => void;

  // Callbacks
  onSearch: (query: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;

  // Configuration
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  autoFocus?: boolean;

  // Features
  enableHistory?: boolean;
  enableSuggestions?: boolean;
  enableDropdown?: boolean;
}

export function UnifiedSearchBar({
  value: controlledValue,
  onChange: onControlledChange,
  onSearch,
  onFocus,
  onBlur,
  placeholder,
  className = '',
  disabled = false,
  autoFocus = false,
  enableHistory = true,
  enableSuggestions = true,
  enableDropdown = true,
}: UnifiedSearchBarProps) {
  const t = useTranslations('search');

  // Input state
  const {
    value: internalValue,
    setValue: setInternalValue,
    inputRef,
    handleClear,
    handleSearch: executeSearch,
  } = useSearchInput({
    initialValue: controlledValue || '',
  });

  // Use controlled or internal value
  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const setValue = onControlledChange || setInternalValue;

  // Focus state
  const [isFocused, setIsFocused] = useState(false);

  // Dropdown state
  const {
    isOpen: isDropdownOpen,
    highlightedIndex,
    previewValue,
    containerRef,
    open: openDropdown,
    close: closeDropdown,
    highlight,
    preview,
    reset: resetDropdown,
  } = useSearchDropdown();

  // History & Suggestions
  const { history, addToHistory, removeFromHistory, clearHistory } = useSearchHistory();
  const { suggestions, isLoading: isLoadingSuggestions } = useSearchSuggestions(value, {
    enabled: enableSuggestions && isDropdownOpen,
    minLength: 1,
  });

  // Long press for mobile
  const {
    longPressedItem,
    start: startLongPress,
    end: endLongPress,
    cancel: cancelLongPress,
  } = useLongPress({
    onLongPress: () => {}, // handled in UI
  });

  // Filter visible items
  const visibleHistory = React.useMemo(() => {
    const query = value.trim().toLowerCase();
    if (query.length === 0) return history.slice(0, 5);
    return history.filter((h) => h.toLowerCase().includes(query)).slice(0, 5);
  }, [history, value]);

  const visibleSuggestions = suggestions.slice(0, 5);
  const visibleCombined = [...visibleHistory, ...visibleSuggestions];

  // Handlers
  const handleSelectItem = (item: string) => {
    setValue(item);
    if (enableHistory) {
      addToHistory(item);
    }
    onSearch(item);
    closeDropdown();
  };

  const handlePreviewItem = (item: string) => {
    preview(item);
    openDropdown();
    inputRef.current?.focus();
  };

  const handleSearchClick = () => {
    const searchValue = previewValue ?? value;
    const trimmed = searchValue.trim();

    if (trimmed) {
      if (enableHistory) {
        addToHistory(trimmed);
      }
      onSearch(trimmed);
      closeDropdown();
    }
  };

  const handleInputChange = (newValue: string) => {
    setValue(newValue);
    preview(null);
    highlight(-1);
  };

  // Keyboard navigation
  const { handleKeyDown } = useSearchKeyboard({
    items: visibleCombined,
    highlightedIndex,
    isDropdownOpen,
    onHighlight: highlight,
    onPreview: preview,
    onSelect: handleSelectItem,
    onSearch: handleSearchClick,
    onClose: closeDropdown,
    onOpen: openDropdown,
  });

  // Auto focus
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus, inputRef]);

  // Display value (preview or actual)
  const displayValue = previewValue ?? value;

  return (
    <div className={`flex-1 relative ${className}`} ref={containerRef}>
      <SearchInput
        value={displayValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          setIsFocused(true);
          if (enableDropdown) {
            openDropdown();
          }
          onFocus?.();
        }}
        onBlur={() => {
          setIsFocused(false);
          setTimeout(() => {
            if (!containerRef.current?.contains(document.activeElement)) {
              closeDropdown();
            }
          }, 200);
          onBlur?.();
        }}
        onClear={() => {
          handleClear();
          resetDropdown();
        }}
        placeholder={placeholder || t('placeholder')}
        disabled={disabled}
        isFocused={isFocused}
        inputRef={inputRef}
      />

      {/* Dropdown */}
      {isDropdownOpen && enableDropdown && !disabled && (
        <SearchDropdown
          history={enableHistory ? visibleHistory : []}
          onSelectHistory={handleSelectItem}
          onDeleteHistory={removeFromHistory}
          onClearHistory={clearHistory}
          onPreviewHistory={handlePreviewItem}
          suggestions={enableSuggestions ? visibleSuggestions : []}
          onSelectSuggestion={handleSelectItem}
          isLoadingSuggestions={isLoadingSuggestions}
          highlightedIndex={highlightedIndex}
          longPressedItem={longPressedItem}
          searchValue={value}
          onCancelLongPress={cancelLongPress}
          onTouchStart={startLongPress}
          onTouchEnd={endLongPress}
          onMouseEnter={highlight}
          onMouseLeave={() => highlight(-1)}
        />
      )}
    </div>
  );
}
