'use client';

import { useQuery } from '@tanstack/react-query';
import { getClass, getClasses } from '@/lib/api';
import { shouldRetryApiQuery } from '@/lib/api-errors';

export const classQueryKeys = {
  all: ['classes'] as const,
  lists: () => [...classQueryKeys.all, 'list'] as const,
  details: () => [...classQueryKeys.all, 'detail'] as const,
  detail: (classId: string) =>
    [...classQueryKeys.details(), classId] as const,
  students: (classId: string, search = '') =>
    [
      ...classQueryKeys.detail(classId),
      'students',
      search.trim().toLowerCase(),
    ] as const,
};

export function useClasses() {
  return useQuery({
    queryKey: classQueryKeys.lists(),
    queryFn: getClasses,
    retry: shouldRetryApiQuery,
  });
}

export function useClass(classId: string) {
  return useQuery({
    queryKey: classQueryKeys.detail(classId),
    queryFn: () => getClass(classId),
    enabled: Boolean(classId),
    retry: shouldRetryApiQuery,
  });
}
