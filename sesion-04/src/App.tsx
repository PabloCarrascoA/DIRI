import { useState } from 'react';
import EnrolList from './components/EnrolList/EnrolList';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm.tsx';
import FormSelector from './components/FormSelector/FormSelector';
import type { EnrolledStudent, Program, Student } from './entities/Student';

function App() {
  const [program, setProgram] = useState<Program>('UG');
  const [students, setStudents] = useState<EnrolledStudent[]>([]);
  const enrolmentCount = students.filter(student => student.program === program).length;

  function registerEnrolment(student: Student) {
    const enrolledStudent = { ...student, id: crypto.randomUUID() };
    setStudents(previous => [...previous, enrolledStudent]);
  }

  return (
    <main>
      <FormSelector
        program={program}
        enrolmentCount={enrolmentCount}
        onProgramChange={setProgram}
      />
      <EnrolmentForm
        chosenProgram={program}
        onStudentChanged={registerEnrolment}
      />
      <EnrolList students={students} />
    </main>
  );
}

export default App;
