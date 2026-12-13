import './FormSelector.css';

export type Program = 'UG' | 'PG';

type FormSelectorProps = {
  program: Program;
  enrolmentCount: number;
  onProgramChange: (program: Program) => void;
};

export default function FormSelector({
  program,
  enrolmentCount,
  onProgramChange,
}: FormSelectorProps) {
  return (
    <div className="form-selector">
      <label htmlFor="program">Tipo de estudio</label>{' '}
      <select
        id="program"
        value={program}
        onChange={event => onProgramChange(event.target.value === 'PG' ? 'PG' : 'UG')}
      >
        <option value="UG">Grado</option>
        <option value="PG">Postgrado</option>
      </select>
      <p>Matrículas del programa seleccionado: {enrolmentCount}</p>
    </div>
  );
}
