import { ChangeEvent, useCallback } from 'react';
import { NumberInput } from '../numberInput';
import s from './styles.module.scss';

interface StepperProps {
  value: number | string;
  min?: number; 
  step?: number;
  onChange: (value: number | string) => void;
}

function Stepper({ value, min = 1, step = 1, onChange }: StepperProps) {
  const numericValue =
    value === '' || Number.isNaN(Number(value)) ? min : Number(value);

  const atMin = numericValue <= min;

  const increment = useCallback(
    () => onChange(numericValue + step),
    [numericValue, step, onChange],
  );

  const decrement = useCallback(
    () => onChange(Math.max(min, numericValue - step)),
    [numericValue, min, step, onChange],
  );

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      if (raw === '') {
        onChange('');
        return;
      }
      const val = parseInt(raw, 10);
      if (!Number.isNaN(val)) {
        onChange(Math.max(min, val));
      }
    },
    [min, onChange],
  );

  const handleBlur = useCallback(() => {
    if (value === '' || Number.isNaN(Number(value))) {
      onChange(min);
    }
  }, [value, min, onChange]);

  return (
    <div className={s.stepper}>
      <button
        type="button"
        className={s.stepper__btn}
        onClick={decrement}
        disabled={atMin}
      >
        −
      </button>

      <NumberInput
          label="Number of tables"
          fillRow
          value={value}
          min={min}
          step={step}
          onChange={handleInputChange}
          onBlur={handleBlur}
        />

      <button type="button" className={s.stepper__btn} onClick={increment}>
        +
      </button>
    </div>
  );
}

export default Stepper;
