import { Stepper } from '../../../../shared/ui';
import s from './styles.module.scss';

interface NumberOfTablesProps {
  count: number | string;
  onChange: (value: number | string) => void;
}

function NumberOfTables({ count, onChange }: NumberOfTablesProps) {
  return (
    <div className={s.number_tables}>
      <div className={s.number_tables__text}>Auto Buy-In and Auto Rebuy</div>
      <Stepper value={count} min={1} step={1} onChange={onChange} />
    </div>
  );
}

export default NumberOfTables;
