import { useState } from 'react';
import { programNames, type Program, type Student } from '../../entities/Student';
import './EnrolmentForm.css';

type EnrolmentFormProps = {
  chosenProgram: Program;
  onStudentChanged: (student: Student) => void;
};

function EnrolmentForm({ chosenProgram, onStudentChanged }: EnrolmentFormProps) {
  const [welcomeMessage, setWelcomeMessage] = useState('');

  function registerStudent(formData: FormData) {
    const firstName = formData.get('fname');
    const lastName = formData.get('lname');

    if (typeof firstName !== 'string' || typeof lastName !== 'string') return;

    setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);
    onStudentChanged({ firstName, lastName, program: chosenProgram });
  }

  return (
    <form className="enrolment-form" action={registerStudent}>
      <h2>Datos del estudiante</h2>
      <p>Estudios: {programNames[chosenProgram]}</p>

      <div className="enrolment-form__field">
        <label htmlFor="fname">Nombre</label>
        <input
          id="fname"
          name="fname"
          type="text"
          required
        />
      </div>

      <div className="enrolment-form__field">
        <label htmlFor="lname">Apellidos</label>
        <input
          id="lname"
          name="lname"
          type="text"
          required
        />
      </div>

      <div className="enrolment-form__actions">
        <button type="submit">Registrar</button>
        <p role="status">{welcomeMessage}</p>
      </div>
    </form>
  );
}

export default EnrolmentForm;
