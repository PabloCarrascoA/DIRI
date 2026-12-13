export type Program = 'UG' | 'PG';

export const programNames: Record<Program, string> = {
  UG: 'Grado',
  PG: 'Postgrado',
};

export interface Student {
  id?: string;
  firstName: string;
  lastName: string;
  program: Program;
}

export type EnrolledStudent = Student & { id: string };
