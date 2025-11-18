'use client';

import { useState, useCallback, useRef } from 'react';
import { validateSearch } from '@/app/lib/validations/search.validator';

interface UseSearchInputProps {
  initialValue?: string;
  onSearch?: (query: string) => void;
  validateOnChange?: boolean;
}

export function useSearchInput({
  initialValue = '',
  onSearch,
  validateOnChange = false,
}: UseSearchInputProps = {}) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | undefined>();
  const inputRef = useRef<HTMLInputElement>(null); // ✅ Cambio aquí: null en lugar de | null

  const handleChange = useCallback((newValue: string) => {
    setValue(newValue);
    
    if (validateOnChange) {
      const { isValid, error } = validateSearch(newValue);
      setError(isValid ? undefined : error);
    } else {
      setError(undefined);
    }
  }, [validateOnChange]);

  const handleClear = useCallback(() => {
    setValue('');
    setError(undefined);
    inputRef.current?.focus();
  }, []);

  const handleSearch = useCallback(() => {
    const { isValid, error, data } = validateSearch(value);
    
    if (!isValid) {
      setError(error);
      return false;
    }

    const trimmed = data!;
    if (onSearch) {
      onSearch(trimmed);
    }
    
    setError(undefined);
    return true;
  }, [value, onSearch]);

  return {
    value,
    setValue: handleChange,
    error,
    setError,
    inputRef,
    handleClear,
    handleSearch,
    hasError: !!error,
  };
}
