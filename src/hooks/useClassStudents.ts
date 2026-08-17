'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getClassStudents } from '@/lib/api';
import { shouldRetryApiQuery } from '@/lib/api-errors';
import { classQueryKeys } from '@/hooks/useClasses';

export function useClassStudents(classId: string, search = '') {
  return useQuery({
    queryKey: classQueryKeys.students(classId, search),
    queryFn: () => getClassStudents(classId, search),
    enabled: Boolean(classId),
    placeholderData: keepPreviousData,
    retry: shouldRetryApiQuery,
  });
}
