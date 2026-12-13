import { useState, type SubmitEvent } from 'react';
import './EnrolmentForm.css';

type EnrolmentFormProps = {
  chosenProgram: string;
  onRegister: () => void;
};

function EnrolmentForm({ chosenProgram, onRegister }: EnrolmentFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState('');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);
    onRegister();
  }

  return (
    <form className="enrolment-form" onSubmit={handleSubmit}>
      <h2>Datos del estudiante</h2>
      <p>Estudios: {chosenProgram}</p>

      <div className="enrolment-form__field">
        <label htmlFor="fname">Nombre</label>
        <input
          id="fname"
          name="fname"
          type="text"
          value={firstName}
          onChange={event => setFirstName(event.target.value)}
          required
        />
      </div>

      <div className="enrolment-form__field">
        <label htmlFor="lname">Apellidos</label>
        <input
          id="lname"
          name="lname"
          type="text"
          value={lastName}
          onChange={event => setLastName(event.target.value)}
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
