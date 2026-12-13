import { useState } from 'react';
import type { EnrolledStudent, Program, Student } from './entities/Student';

export function useEnrolmentViewModel() {
  const [program, setProgram] = useState<Program>('UG');
  const [students, setStudents] = useState<EnrolledStudent[]>([]);
  const [editingStudent, setEditingStudent] = useState<EnrolledStudent>();
  const enrolmentCount = students.filter(student => student.program === program).length;

  function saveEnrolment(student: Student) {
    if (student.id !== undefined) {
      const updatedStudent = { ...student, id: student.id };
      setStudents(previous =>
        previous.map(item => item.id === updatedStudent.id ? updatedStudent : item)
      );
      setEditingStudent(undefined);
      return;
    }

    const enrolledStudent = { ...student, id: crypto.randomUUID() };
    setStudents(previous => [...previous, enrolledStudent]);
  }

  function removeEnrolment(id: string) {
    setStudents(previous => previous.filter(student => student.id !== id));
    if (editingStudent?.id === id) setEditingStudent(undefined);
  }

  function editEnrolment(student: EnrolledStudent) {
    setProgram(student.program);
    setEditingStudent(student);
  }

  function cancelEditing() {
    setEditingStudent(undefined);
  }

  return {
    program,
    setProgram,
    students,
    editingStudent,
    enrolmentCount,
    saveEnrolment,
    removeEnrolment,
    editEnrolment,
    cancelEditing,
  };
}
