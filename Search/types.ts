// types/search.types.ts

/**
 * Tipos unificados para el sistema de búsqueda
 * Versión refactorizada 3.0.0
 */

// ============================================================================
// CORE TYPES
// ============================================================================

export interface SearchHistoryItem {
  query: string;
  timestamp: number;
  id?: string;
}

export interface SearchSuggestion {
  term: string;
  count?: number;
  score?: number;
  source?: 'history' | 'popular' | 'ai';
  metadata?: Record<string, unknown>;
}

// ============================================================================
// CONFIGURATION
// ============================================================================

export interface SearchConfig {
  enableHistory?: boolean;
  enableSuggestions?: boolean;
  enableDropdown?: boolean;
  maxHistoryItems?: number;
  maxSuggestions?: number;
  debounceMs?: number;
  minLengthForSuggestions?: number;
  autoFocus?: boolean;
  persistHistory?: boolean;
  storageKey?: string;
}

export const DEFAULT_SEARCH_CONFIG: Required<SearchConfig> = {
  enableHistory: true,
  enableSuggestions: true,
  enableDropdown: true,
  maxHistoryItems: 10,
  maxSuggestions: 5,
  debounceMs: 300,
  minLengthForSuggestions: 1,
  autoFocus: false,
  persistHistory: true,
  storageKey: 'job_search_history_v1',
};

// ============================================================================
// COMPONENT PROPS
// ============================================================================

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onClear?: () => void;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  isFocused?: boolean;
  inputRef?: React.RefObject<HTMLInputElement>;
  className?: string;
}

export interface UnifiedSearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  onSearch: (query: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  enableHistory?: boolean;
  enableSuggestions?: boolean;
  enableDropdown?: boolean;
}

export interface SearchDropdownProps {
  history: string[];
  onSelectHistory: (item: string) => void;
  onDeleteHistory: (item: string) => void;
  onClearHistory: () => void;
  onPreviewHistory: (item: string) => void;
  suggestions: string[];
  onSelectSuggestion: (item: string) => void;
  isLoadingSuggestions?: boolean;
  highlightedIndex: number;
  longPressedItem: string | null;
  searchValue: string;
  onCancelLongPress: () => void;
  onTouchStart: (item: string) => () => void;
  onTouchEnd: () => void;
  onMouseEnter: (index: number) => void;
  onMouseLeave: () => void;
}

// ============================================================================
// HOOK RETURN TYPES
// ============================================================================

export interface UseSearchInputReturn {
  value: string;
  setValue: (value: string) => void;
  error?: string;
  setError: (error?: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
  handleClear: () => void;
  handleSearch: () => boolean;
  hasError: boolean;
}

export interface UseSearchDropdownReturn {
  isOpen: boolean;
  highlightedIndex: number;
  previewValue: string | null;
  containerRef: React.RefObject<HTMLDivElement>;
  open: () => void;
  close: () => void;
  highlight: (index: number) => void;
  preview: (value: string | null) => void;
  reset: () => void;
  setIsOpen: (isOpen: boolean) => void;
}

export interface UseSearchKeyboardReturn {
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export interface UseLongPressReturn {
  longPressedItem: string | null;
  start: (item: string) => () => void;
  end: () => void;
  cancel: () => void;
}

// ============================================================================
// API TYPES
// ============================================================================

export interface SuggestionsResponse {
  success: boolean;
  data?: {
    suggestions?: Array<{
      term?: string;
      count?: number;
      score?: number;
      source?: string;
    }>;
  };
  error?: string;
}

export interface HistoryResponse {
  success: boolean;
  data?: {
    searchHistory?: SearchHistoryItem[];
  };
  error?: string;
}

export interface AddHistoryPayload {
  searchTerm: string;
  timestamp?: number;
}

export interface DeleteHistoryPayload {
  searchTerm: string;
}

// ============================================================================
// VALIDATION
// ============================================================================

export interface SearchValidationResult {
  isValid: boolean;
  error?: string;
  data?: string;
}

export interface SearchValidationRules {
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  customValidator?: (value: string) => SearchValidationResult;
}

// ============================================================================
// CONSTANTS
// ============================================================================

export const SEARCH_KEYS = {
  ENTER: 'Enter',
  ESCAPE: 'Escape',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
} as const;

export const SEARCH_EVENTS = {
  SEARCH: 'search',
  HISTORY_SELECT: 'history:select',
  SUGGESTION_SELECT: 'suggestion:select',
  CLEAR: 'clear',
} as const;

export type SearchKey = typeof SEARCH_KEYS[keyof typeof SEARCH_KEYS];
export type SearchEvent = typeof SEARCH_EVENTS[keyof typeof SEARCH_EVENTS];