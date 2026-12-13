import { DetailsList, SelectionMode, initializeIcons, type IColumn } from '@fluentui/react';
import { MdDelete } from 'react-icons/md';
import { programNames, type EnrolledStudent } from '../../entities/Student';
import './EnrolList.css';

initializeIcons();

const studentColumns: IColumn[] = [
  { key: 'firstName', name: 'Nombre', fieldName: 'firstName', minWidth: 75, isResizable: true },
  { key: 'lastName', name: 'Apellidos', fieldName: 'lastName', minWidth: 85, isResizable: true },
  {
    key: 'program',
    name: 'Estudios',
    fieldName: 'program',
    minWidth: 80,
    isResizable: true,
    onRender: (student: EnrolledStudent) => programNames[student.program],
  },
];

type EnrolListProps = {
  students: EnrolledStudent[];
  onStudentRemoved: (id: string) => void;
};

export default function EnrolList({ students, onStudentRemoved }: EnrolListProps) {
  const columns: IColumn[] = [
    ...studentColumns,
    {
      key: 'actions',
      name: 'Acciones',
      minWidth: 75,
      onRender: (student: EnrolledStudent) => (
        <button
          type="button"
          aria-label={`Borrar matrícula de ${student.firstName} ${student.lastName}`}
          onClick={() => onStudentRemoved(student.id)}
        >
          <MdDelete aria-hidden="true" />
        </button>
      ),
    },
  ];

  return (
    <section className="enrol-list" aria-labelledby="enrol-list-title">
      <h2 id="enrol-list-title">Matrículas</h2>
      <DetailsList
        items={students}
        columns={columns}
        getKey={(student: EnrolledStudent) => student.id}
        selectionMode={SelectionMode.none}
        ariaLabelForGrid="Lista de matrículas"
      />
    </section>
  );
}
