import axios from 'axios';
import type {
  Class,
  ClassesResponse,
  EnrollStudentRequest,
  EnrollStudentResponse,
  RemoveStudentResponse,
  Student,
  StudentsResponse,
} from '@/types/api';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

function encodeId(id: string) {
  return encodeURIComponent(id.trim());
}

export async function getClasses(): Promise<Class[]> {
  const response = await api.get<ClassesResponse>('/classes');

  return response.data.data;
}

export async function getClass(classId: string): Promise<Class> {
  const response = await api.get<Class>(`/classes/${encodeId(classId)}`);

  return response.data;
}

export async function getClassStudents(
  classId: string,
  search?: string
): Promise<StudentsResponse> {
  const response = await api.get<StudentsResponse>(
    `/classes/${encodeId(classId)}/students`,
    {
      params: search?.trim() ? { search: search.trim() } : undefined,
    }
  );

  return response.data;
}

export async function getStudents(): Promise<StudentsResponse> {
  const response = await api.get<StudentsResponse>('/students');

  return response.data;
}

export async function getStudent(studentId: string): Promise<Student> {
  const response = await api.get<Student>(`/students/${encodeId(studentId)}`);

  return response.data;
}

export async function enrollStudent(
  classId: string,
  studentId: string
): Promise<EnrollStudentResponse> {
  const payload: EnrollStudentRequest = { studentId };
  const response = await api.post<EnrollStudentResponse>(
    `/classes/${encodeId(classId)}/students`,
    payload
  );

  return response.data;
}

export async function removeStudent(
  classId: string,
  studentId: string
): Promise<RemoveStudentResponse> {
  const response = await api.delete<RemoveStudentResponse>(
    `/classes/${encodeId(classId)}/students/${encodeId(studentId)}`
  );

  return response.data;
}
