import { DetailsList, SelectionMode, initializeIcons, type IColumn } from '@fluentui/react';
import { programNames, type EnrolledStudent } from '../../entities/Student';
import './EnrolList.css';

initializeIcons();

const columns: IColumn[] = [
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
};

export default function EnrolList({ students }: EnrolListProps) {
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
