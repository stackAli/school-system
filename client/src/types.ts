export type Role = "admin" | "student";

export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  created_at: string;
};

export type Course = {
  id: number;
  code: string;
  title: string;
  description: string | null;
  capacity: number;
  created_at: string;
  seats_taken: number;
  is_registered: boolean;
};

export type MyRegistration = {
  id: number;
  registered_at: string;
  course_id: number;
  code: string;
  title: string;
  description: string | null;
};

export type AdminRegistration = {
  id: number;
  created_at: string;
  student_id: number;
  student_name: string;
  student_email: string;
  course_id: number;
  course_code: string;
  course_title: string;
};

export type Student = {
  id: number;
  name: string;
  email: string;
  created_at: string;
  course_count: number;
};

export type Stats = {
  students: number;
  courses: number;
  registrations: number;
};