import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for debouncing values
 * @param value - The value to debounce
 * @param delay - Delay in milliseconds (default: 300ms)
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Custom hook for API calls with loading state and error handling
 * @param apiCall - The API function to call
 * @param dependencies - Dependencies array for useEffect
 * @returns Object containing data, loading state, error, and refetch function
 */
export function useApiCall<T>(
  apiCall: () => Promise<T>,
  dependencies: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await apiCall();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('API call failed:', err);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}

/**
 * Custom hook for search functionality with debouncing
 * @param searchApiCall - The API function that accepts search text
 * @param initialSearch - Initial search value
 * @param debounceDelay - Debounce delay in milliseconds (default: 300ms)
 * @returns Object containing search state and handlers
 */
export function useSearch<T>(
  searchApiCall: (searchText: string) => Promise<T>,
  initialSearch: string = '',
  debounceDelay: number = 300
) {
  const [searchText, setSearchText] = useState<string>(initialSearch);
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearchText = useDebounce(searchText, debounceDelay);

  const performSearch = useCallback(async (search: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await searchApiCall(search);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  }, [searchApiCall]);

  useEffect(() => {
    performSearch(debouncedSearchText);
  }, [debouncedSearchText, performSearch]);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  }, []);

  return {
    searchText,
    setSearchText,
    data,
    loading,
    error,
    handleSearchChange,
    refetch: () => performSearch(searchText),
  };
}
