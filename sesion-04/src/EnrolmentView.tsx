import EnrolList from './components/EnrolList/EnrolList';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import FormSelector from './components/FormSelector/FormSelector';
import { useEnrolmentViewModel } from './useEnrolmentViewModel';

export default function EnrolmentView() {
  const {
    program,
    setProgram,
    students,
    editingStudent,
    enrolmentCount,
    saveEnrolment,
    removeEnrolment,
    editEnrolment,
    cancelEditing,
  } = useEnrolmentViewModel();

  return (
    <main>
      <FormSelector
        program={program}
        enrolmentCount={enrolmentCount}
        onProgramChange={setProgram}
      />
      <EnrolmentForm
        chosenProgram={program}
        editingStudent={editingStudent}
        onStudentChanged={saveEnrolment}
        onCancelEditing={cancelEditing}
      />
      <EnrolList
        students={students}
        onStudentRemoved={removeEnrolment}
        onStudentEditing={editEnrolment}
      />
    </main>
  );
}
