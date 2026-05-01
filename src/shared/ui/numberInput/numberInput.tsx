import cn from 'classnames';
import { InputHTMLAttributes, useId } from 'react';

import s from './styles.module.scss';

export interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  disabled?: boolean;
  label?: string;
  fillRow?: boolean;
}

export const NumberInput = ({
  placeholder = '',
  error,
  disabled,
  className,
  label,
  fillRow,
  value,
  min,
  max,
  step,
  onBlur,
  onChange,
  ...rest
}: IInputProps) => {
  const id = useId();

  const inputEl = (
    <input
      className={cn(
        s.input,
        {
          [s.disabled]: disabled,
          [s.error]: error,
          [s.input_inField]: label,
        },
        className
      )}
      id={id}
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      autoComplete={'off'}
      onBlur={onBlur}
      {...rest}
    />
  );

  return (
    <div className={cn(s.container, { [s.container_grow]: fillRow })}>
      {label ? (
        <div
          className={cn(s.field, {
            [s.field_disabled]: disabled,
            [s.field_error]: error,
          })}
        >
          <label className={s.fieldLabel} htmlFor={id}>
            {label}
          </label>
          {inputEl}
        </div>
      ) : (
        inputEl
      )}
      {error && <div className={s.errorText}>{error}</div>}
    </div>
  );
};
