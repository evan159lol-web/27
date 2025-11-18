// components/SearchInput.tsx
'use client';

import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchInputProps {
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

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      onChange,
      onKeyDown,
      onFocus,
      onBlur,
      onClear,
      placeholder = 'Buscar...',
      disabled = false,
      hasError = false,
      isFocused = false,
      inputRef,
      className = '',
    },
    ref,
  ) => {
    const showClearButton = value.length > 0 && !disabled;

    return (
      <div className={`relative group ${className}`}>
        {/* Search Icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <Search
            className={`w-5 h-5 transition-all duration-300 ${
              isFocused
                ? 'text-blue-400 scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]'
                : 'text-muted-foreground group-hover:text-blue-500'
            }`}
          />
        </div>

        {/* Clear Button */}
        {showClearButton && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Limpiar búsqueda"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Input */}
        <input
          ref={inputRef || ref}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          onBlur={onBlur}
          disabled={disabled}
          className={`
          w-full pl-12 pr-12 py-4 
          bg-white/90 backdrop-blur-md
          border-2 rounded-2xl
          font-medium text-foreground placeholder:text-muted-foreground/60
          transition-all duration-300 ease-out
          shadow-lg
          disabled:opacity-50 disabled:cursor-not-allowed
          ${
            isFocused
              ? 'border-primary shadow-[0_0_30px_rgba(59,130,246,0.3)] scale-[1.02] bg-white'
              : 'border-primary hover:border-blue-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]'
          }
          ${hasError ? 'border-red-500 shadow-[0_0_0_1px_red]' : ''}
          ${disabled ? 'bg-gray-100' : ''}
        `}
        />

        {/* Focus indicator */}
        {isFocused && !disabled && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />
        )}
      </div>
    );
  },
);

SearchInput.displayName = 'SearchInput';
