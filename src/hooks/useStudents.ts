'use client';

import { useQuery } from '@tanstack/react-query';
import { getStudent, getStudents } from '@/lib/api';

export const studentQueryKeys = {
  all: ['students'] as const,
  lists: () => [...studentQueryKeys.all, 'list'] as const,
  details: () => [...studentQueryKeys.all, 'detail'] as const,
  detail: (studentId: string) =>
    [...studentQueryKeys.details(), studentId] as const,
};

export function useStudents() {
  return useQuery({
    queryKey: studentQueryKeys.lists(),
    queryFn: getStudents,
  });
}

export function useStudent(studentId: string) {
  return useQuery({
    queryKey: studentQueryKeys.detail(studentId),
    queryFn: () => getStudent(studentId),
    enabled: Boolean(studentId),
  });
}
