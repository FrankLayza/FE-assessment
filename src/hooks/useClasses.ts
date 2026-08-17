'use client';

import { useQuery } from '@tanstack/react-query';
import { getClasses } from '@/lib/api';

export const classQueryKeys = {
  all: ['classes'] as const,
};

export function useClasses() {
  return useQuery({
    queryKey: classQueryKeys.all,
    queryFn: getClasses,
  });
}
