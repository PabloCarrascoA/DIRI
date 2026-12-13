import { useState } from 'react';
import { programNames, type EnrolledStudent, type Program, type Student } from '../../entities/Student';
import './EnrolmentForm.css';

type EnrolmentFormProps = {
  chosenProgram: Program;
  editingStudent?: EnrolledStudent;
  onStudentChanged: (student: Student) => void;
  onCancelEditing: () => void;
};

function EnrolmentForm({
  chosenProgram,
  editingStudent,
  onStudentChanged,
  onCancelEditing,
}: EnrolmentFormProps) {
  const [message, setMessage] = useState('');

  function saveStudent(formData: FormData) {
    const firstName = formData.get('fname');
    const lastName = formData.get('lname');

    if (typeof firstName !== 'string' || typeof lastName !== 'string') return;

    setMessage(editingStudent ? 'Matrícula actualizada.' : `Bienvenido/a ${firstName} ${lastName}`);
    onStudentChanged({ id: editingStudent?.id, firstName, lastName, program: chosenProgram });
  }

  return (
    <form key={editingStudent?.id ?? 'new'} className="enrolment-form" action={saveStudent}>
      <h2>Datos del estudiante</h2>
      <p>Estudios: {programNames[chosenProgram]}</p>

      <div className="enrolment-form__field">
        <label htmlFor="fname">Nombre</label>
        <input
          id="fname"
          name="fname"
          type="text"
          defaultValue={editingStudent?.firstName ?? ''}
          required
        />
      </div>

      <div className="enrolment-form__field">
        <label htmlFor="lname">Apellidos</label>
        <input
          id="lname"
          name="lname"
          type="text"
          defaultValue={editingStudent?.lastName ?? ''}
          required
        />
      </div>

      <div className="enrolment-form__actions">
        <button type="submit">{editingStudent ? 'Actualizar' : 'Registrar'}</button>
        {editingStudent && (
          <button type="button" onClick={onCancelEditing}>Cancelar</button>
        )}
        {!editingStudent && <p role="status">{message}</p>}
      </div>
    </form>
  );
}

export default EnrolmentForm;
