import cn from 'classnames';
import { InputHTMLAttributes, useId, useState } from 'react';

import s from './styles.module.scss';

export interface IRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  title?: string;
  className?: string;
  disabled?: boolean;
  checked?: boolean;
  onChange?: () => void;
  labelPosition?: 'left' | 'right';
}

export const RadioButton = ({
  title,
  className,
  checked,
  onChange,
  disabled,
  labelPosition = 'right',
  ...rest
}: IRadioProps) => {
  const id = useId();

  const [hovered, setHovered] = useState(false);
  const [focus, setFocus] = useState(false);
  const onChangeChecked = () => {
    onChange?.();
  };
  const handleFocus = () => {
    setFocus(!focus);
  };

  return (
    <div>
      <div
        className={cn(s.container, {
          [s.labelPositionLeft]: labelPosition === 'left'
        })}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <input
          id={id}
          checked={checked}
          disabled={disabled}
          onChange={onChangeChecked}
          onFocus={handleFocus}
          type={'radio'}
          className={s.radioWrapper}
          {...rest}
        />
        <label
          htmlFor={id}
          className={cn(s.radio, {
            [s.checked]: checked,
            [s.disabled]: disabled,
            [s.focus]: focus && !disabled
          })}
        >
          {checked && (
            <span
              className={cn(
                s.radioContainer,
                {
                  [s.hover]: hovered && !disabled,
                  [s.disabled]: disabled,
                },
                className
              )}
            >
              <span
                className={cn(s.dot, {
                  [s.hoverDot]: hovered && !disabled
                })}
              ></span>
            </span>
          )}
        </label>
        <label
          htmlFor={id}
          className={cn(s.title, {
            [s.disabled]: disabled
          })}
        >
          {title}
        </label>
      </div>
    </div>
  );
};
