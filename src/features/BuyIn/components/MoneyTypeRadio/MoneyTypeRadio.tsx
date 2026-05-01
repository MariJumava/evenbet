import { RadioButton } from '../../../../shared/ui/radioButton';
import s from './styles.module.scss';

export const MONEY_TYPES = {
  REAL: 'real',
  CASH: 'cash',
} as const;

export type MoneyType = (typeof MONEY_TYPES)[keyof typeof MONEY_TYPES];

interface MoneyTypeRadioProps {
  moneyType: MoneyType;
  onChange: (type: MoneyType) => void;
  disabled?: boolean;
  labelPosition?: 'left' | 'right';
}

function MoneyTypeRadio({ moneyType, onChange, labelPosition = 'right', }: MoneyTypeRadioProps) {
  return (
    <div className={s.money_type_radio}>
      <div className={s.money_type_radio__wrap}>
          <RadioButton
              name="moneyType"
              value={MONEY_TYPES.REAL}
              labelPosition={labelPosition}
              checked={moneyType === MONEY_TYPES.REAL}
              onChange={() => onChange(MONEY_TYPES.REAL)}
            />
          <span className={s.money_type_radio__text}>Use real money</span>
        </div>
        <div className={s.money_type_radio__wrap}>
          <RadioButton
              name="moneyType"
              value={MONEY_TYPES.CASH}
              labelPosition={labelPosition}
              checked={moneyType === MONEY_TYPES.CASH}
              onChange={() => onChange(MONEY_TYPES.CASH)}
            />
          <span className={s.money_type_radio__text}>Use cash money</span>
        </div>
    </div>
  );
}

export default MoneyTypeRadio;
