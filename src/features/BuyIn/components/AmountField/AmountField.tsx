import { RangeSlider } from '../../../../shared/ui';
import s from './styles.module.scss';

const MIN_AMOUNT = 0.5;
const MAX_AMOUNT = 50;
const STEP = 0.5;

interface AmountFieldProps {
  amount: number | string;
  onChange: (value: number | string) => void;
}

function AmountField({ amount, onChange }: AmountFieldProps) {
  return (
    <div className={s.amount_field}>
      <RangeSlider
        value={amount}
        min={MIN_AMOUNT}
        max={MAX_AMOUNT}
        step={STEP}
        onChange={onChange}
      />
    </div>
  );
}

export default AmountField;
