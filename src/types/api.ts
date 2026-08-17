export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gender: 'male' | 'female';
  dateOfBirth: string;
  email: string;
  phone: string;
  enrollmentDate: string;
  status: 'active' | 'inactive';
}

export interface Class {
  id: string;
  name: string;
  studentIds: string[];
}

export interface ClassesResponse {
  data: Class[];
}

export interface StudentsResponse {
  data: Student[];
  total: number;
}

export interface EnrollStudentRequest {
  studentId: string;
}

export interface EnrollStudentResponse {
  message: string;
  data: Student;
}

export interface RemoveStudentResponse {
  message: string;
}

export interface ApiErrorResponse {
  message: string;
}
