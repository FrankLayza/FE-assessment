'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { enrollStudent, removeStudent } from '@/lib/api';
import { classQueryKeys } from '@/hooks/useClasses';

export function useEnrollStudent(classId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (studentId: string) => enrollStudent(classId, studentId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: classQueryKeys.lists() }),
        queryClient.invalidateQueries({
          queryKey: classQueryKeys.detail(classId),
        }),
      ]);
    },
  });
}

export function useRemoveStudent(classId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (studentId: string) => removeStudent(classId, studentId),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: classQueryKeys.lists() }),
        queryClient.invalidateQueries({
          queryKey: classQueryKeys.detail(classId),
        }),
      ]);
    },
  });
}
