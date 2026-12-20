import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { clampUserCount, fetchRandomUsers } from '../services/userApi';
import type { GenderFilter, UserProfile } from '../types/user';

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

export interface UseUsersResult {
  users: readonly UserProfile[];
  filteredUsers: readonly UserProfile[];
  count: number;
  genderFilter: GenderFilter;
  searchQuery: string;
  status: FetchStatus;
  error: string | null;
  hasLoadedOnce: boolean;
  setCount: (nextCount: number) => void;
  setGenderFilter: (nextGender: GenderFilter) => void;
  setSearchQuery: (nextQuery: string) => void;
  loadUsers: (overrideCount?: number) => Promise<void>;
  clearUsers: () => void;
}

export function useUsers(initialCount = 12): UseUsersResult {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [count, setCountState] = useState<number>(() =>
    clampUserCount(initialCount),
  );
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [status, setStatus] = useState<FetchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [hasLoadedOnce, setHasLoadedOnce] = useState<boolean>(false);

  const activeControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      activeControllerRef.current?.abort();
    };
  }, []);

  const setCount = useCallback((nextCount: number) => {
    setCountState(clampUserCount(nextCount));
  }, []);

  const loadUsers = useCallback(
    async (overrideCount?: number) => {
      activeControllerRef.current?.abort();
      const controller = new AbortController();
      activeControllerRef.current = controller;

      const requestedCount =
        overrideCount !== undefined ? clampUserCount(overrideCount) : count;

      setStatus('loading');
      setError(null);

      try {
        const fetched = await fetchRandomUsers(
          { count: requestedCount },
          controller.signal,
        );

        if (controller.signal.aborted) {
          return;
        }

        setUsers(fetched);
        setStatus('success');
        setHasLoadedOnce(true);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }

        setStatus('error');
        setError(
          err instanceof Error
            ? err.message
            : 'An unexpected error occurred while loading users.',
        );
      }
    },
    [count],
  );

  const clearUsers = useCallback(() => {
    activeControllerRef.current?.abort();
    setUsers([]);
    setSearchQuery('');
    setGenderFilter('all');
    setStatus('idle');
    setError(null);
  }, []);

  const filteredUsers = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return users.filter((user) => {
      if (genderFilter !== 'all' && user.gender !== genderFilter) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        user.fullName.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery) ||
        user.city.toLowerCase().includes(normalizedQuery) ||
        user.country.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [users, genderFilter, searchQuery]);

  return {
    users,
    filteredUsers,
    count,
    genderFilter,
    searchQuery,
    status,
    error,
    hasLoadedOnce,
    setCount,
    setGenderFilter,
    setSearchQuery,
    loadUsers,
    clearUsers,
  };
}
