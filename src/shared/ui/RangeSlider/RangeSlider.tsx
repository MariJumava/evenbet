import { ChangeEvent, useCallback } from 'react';
import { NumberInput } from '../numberInput';
import { RangeInput } from '../rangeInput';
import s from './styles.module.scss';

interface RangeSliderProps {
  value: number | string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number | string) => void;
}

function RangeSlider({ value, min, max, step, onChange }: RangeSliderProps) {
  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      const normalized = raw.replace(',', '.');
      if (/^-?\d+(\.\d+)?$/.test(normalized)) {
        const num = parseFloat(normalized);
        let adjusted = num;
        if (num >= min) {
          adjusted = Math.round((num - min) / step) * step + min;
        }
        const clamped = Math.min(adjusted, max);
        onChange(clamped);
      } else {
        onChange(raw);
      }
    },
    [min, max, step, onChange],
  );

  const handleInputBlur = useCallback(() => {
    if (value === '') {
      onChange(min);
      return;
    }
    const num = parseFloat(String(value).replace(',', '.'));
    if (Number.isNaN(num)) {
      onChange(min);
      return;
    }
    if (num < min) {
      onChange(min);
      return;
    }
    const rounded = Math.round((num - min) / step) * step + min;
    const clamped = Math.min(Math.max(rounded, min), max);
    onChange(clamped);
  }, [value, min, max, step, onChange]);

  const handleSliderChange = useCallback(
    (newValue: number) => {
      onChange(Math.min(Math.max(newValue, min), max));
    },
    [min, max, onChange],
  );

  const setMin = useCallback(() => onChange(min), [min, onChange]);
  const setMax = useCallback(() => onChange(max), [max, onChange]);

  const numericValue = value === '' ? min : Number(value);

  return (
    <div className={s.range_slider}>
      <div className={s.range_slider__controls}>
        <button type="button" className={s.range_slider__btn} onClick={setMin}>
          Min $0.5
        </button>

        <NumberInput
          label="Amount"
          fillRow
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
        />

        <button type="button" className={s.range_slider__btn} onClick={setMax}>
          Max $50
        </button>
      </div>

      <RangeInput
        min={min}
        max={max}
        step={step}
        value={numericValue}
        onChange={handleSliderChange}
      />
    </div>
  );
}

export default RangeSlider;
