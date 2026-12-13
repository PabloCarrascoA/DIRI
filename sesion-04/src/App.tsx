import { useState } from 'react';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm.tsx';
import FormSelector, { type Program } from './components/FormSelector/FormSelector';

function App() {
  const [program, setProgram] = useState<Program>('UG');
  const [enrolments, setEnrolments] = useState({ UG: 0, PG: 0 });

  function registerEnrolment() {
    setEnrolments(previous => ({
      ...previous,
      [program]: previous[program] + 1,
    }));
  }

  return (
    <main>
      <FormSelector
        program={program}
        enrolmentCount={enrolments[program]}
        onProgramChange={setProgram}
      />
      <EnrolmentForm
        chosenProgram={program === 'UG' ? 'Grado' : 'Postgrado'}
        onRegister={registerEnrolment}
      />
    </main>
  );
}

export default App;
