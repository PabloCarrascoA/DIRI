import { useState } from 'react';
import './EnrolmentForm.css';

type EnrolmentFormProps = {
  chosenProgram: string;
  onRegister: () => void;
};

function EnrolmentForm({ chosenProgram, onRegister }: EnrolmentFormProps) {
  const [welcomeMessage, setWelcomeMessage] = useState('');

  function registerStudent(formData: FormData) {
    const firstName = formData.get('fname');
    const lastName = formData.get('lname');

    setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);
    onRegister();
  }

  return (
    <form className="enrolment-form" action={registerStudent}>
      <h2>Datos del estudiante</h2>
      <p>Estudios: {chosenProgram}</p>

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
