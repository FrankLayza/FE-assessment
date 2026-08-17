'use client';

import { useQuery } from '@tanstack/react-query';
import { getClasses,getClassStudents, enrollStudent, removeStudent, getClass } from '@/lib/api';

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
  });
}

export function useClass(classId: string){
  return useQuery({
    queryKey: classQueryKeys.all,
    queryFn: () => getClass(classId),
  })
}


export function useClassesStudents(classId: string, search?: string){
  return useQuery({
    queryKey: classQueryKeys.all,
    queryFn: () => getClassStudents(classId, search),
  });
}

export function useEnrollStudent(classId: string, studentId: string){
  return useQuery({
    queryKey: classQueryKeys.all,
    queryFn: () => enrollStudent(classId, studentId),
  });
}

export function useRemoveStudent(classId: string, studentId: string){
  return useQuery({
    queryKey: classQueryKeys.all,
    queryFn: () => removeStudent(classId, studentId),
  });
}
