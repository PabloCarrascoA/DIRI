import { programNames, type Program } from '../../entities/Student';
import './FormSelector.css';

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
        <option value="UG">{programNames.UG}</option>
        <option value="PG">{programNames.PG}</option>
      </select>
      <p>Matrículas del programa seleccionado: {enrolmentCount}</p>
    </div>
  );
}
