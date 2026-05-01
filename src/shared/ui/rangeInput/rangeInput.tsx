import cn from 'classnames';
import React, { InputHTMLAttributes, KeyboardEventHandler, MouseEventHandler, useEffect, useId, useRef, useState } from 'react';
import s from './styles.module.scss';

export interface IRangeProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  min?: number;
  max?: number;
  error?: string;
  label?: string;
  value: number;
  step: number;
  className?: string;
  onChange: (value: number) => void;
}

export const RangeInput: React.FC<IRangeProps> = ({
  min = 0,
  max = 10,
  step,
  error,
  disabled = false,
  value,
  className,
  onChange
}) => {
const id = useId();
const idRange = useId();
const idLine = useId();

const lineRef = useRef<HTMLLabelElement | null>(null);
const dragStartCursorRef = useRef(0);
const dragStartValueRef = useRef(value);
const isDraggingRef = useRef(false);
const [valueScale, setValueScale] = useState(value);
const [minMaxValue, setMinMaxValue] = useState({ min: min, max: max });
const [isFocused, setIsFocused] = useState(false);

  const roundToStep = (value: number): number => {
    return Math.round((value - min) / step) * step + min;
  };

  const onMouseDown: MouseEventHandler<HTMLSpanElement> = (event) => {
    if (!disabled) {
      isDraggingRef.current = true;
      dragStartCursorRef.current = event.pageX;
      dragStartValueRef.current = value;
      setIsFocused(true);
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    }
  };

  const handleMouseMove = (event: MouseEvent) => {
    if (isDraggingRef.current && lineRef.current) {
      const deltaX = event.pageX - dragStartCursorRef.current;
      const sliderWidth = lineRef.current.clientWidth || 1;
      const valueDelta = (deltaX * (max - min)) / sliderWidth;
      const newValue = roundToStep(dragStartValueRef.current + valueDelta);
      if (newValue >= minMaxValue.min && newValue <= minMaxValue.max) {
        setValueScale(newValue);
        onChange(newValue);
      }
    }
  };

  const handleKeyDown: KeyboardEventHandler<HTMLSpanElement> = (event) => {
    if (!disabled) {
      let newValue = valueScale;
      if (event.key === 'ArrowLeft' && valueScale > minMaxValue.min) {
        newValue = valueScale - step;
      } else if (event.key === 'ArrowRight' && valueScale < minMaxValue.max) {
        newValue = valueScale + step;
      }
      const snappedValue = roundToStep(newValue);
      if (snappedValue >= minMaxValue.min && snappedValue <= minMaxValue.max) {
        setValueScale(snappedValue);
        onChange(snappedValue);
      }
    }
  };

  const onMouseUp = () => {
    isDraggingRef.current = false;
    setIsFocused(false);
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  };

  useEffect(() => {
    setValueScale(value);
    setMinMaxValue({ min: min, max: max });
  }, [min, max, value]);

  const fillPercent =
    max === min ? 0 : ((valueScale - min) / (max - min)) * 100;

  return (
    <div className={className}>
      <div
        className={s.container}
        style={
          {
            '--range-fill-percent': `${fillPercent}%`,
          } as React.CSSProperties
        }
      >
        <input
          id={id}
          data-testid={'range'}
          className={s.range}
          type="range"
          min={min}
          max={max}
          step={step}
          value={valueScale}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <label
          ref={lineRef}
          id={idLine}
          htmlFor={id}
          className={cn(s.line, {
            [s.line_disabled]: disabled,
            [s.line_error]: error && !disabled
          })}
        >
          <span
            tabIndex={0}
            id={idRange}
            onMouseDown={onMouseDown}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            className={cn(s.dot, {
              [s.dot_disabled]: disabled,
              [s.dot_error]: error && !disabled,
              [s.focus]: isFocused && !disabled
            })}
          />
        </label>
      </div>
      <span className={s.errorText}>{error}</span>
    </div>
  );
};
