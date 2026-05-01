import { useState, useCallback } from 'react';
import MoneyTypeRadio, { MONEY_TYPES, MoneyType } from './components/MoneyTypeRadio';
import AmountField from './components/AmountField';
import NumberOfTables from './components/NumberOfTables';
import chip from '../../assets/chip.svg';
import chip_gold from '../../assets/chip_gold.svg';
import card from '../../assets/card.svg';
import header_img from '../../assets/header_img.png';

import s from './styles.module.scss';

const REAL_MONEY_BALANCE = 80;
const CASH_MONEY_BALANCE = 150;

function BuyIn() {
  const [moneyType, setMoneyType] = useState<MoneyType>(MONEY_TYPES.REAL);
  const [amount, setAmount] = useState<number | string>(0.5);
  const [numberOfTables, setNumberOfTables] = useState<number | string>(1);

  const handleCancel = useCallback(() => {
    alert('Canceled');
  }, []);

  const handleOk = useCallback(() => {
    alert(
      `Amount: $${amount}\nMoney type: ${moneyType}\nNumber of tables: ${numberOfTables}`,
    );
  }, [amount, moneyType, numberOfTables]);

  const displayAmount =
    amount === '' || Number.isNaN(Number(amount)) ? 0 : Number(amount);

  return (
    <div className={s.buy_in}>
      <img src={header_img} alt='' className={s.buy_in__img} />
      <div className={s.buy_in__header}>Buy-In</div>

      <div className={s.buy_in__body}>
        <MoneyTypeRadio moneyType={moneyType} onChange={setMoneyType} />
        <div className={s.buy_in__line}></div>

        <div className={s.buy_in__type}>
          <div className={s.buy_in__rowGrid}>
            <img src={chip} alt='' className={s.buy_in__rowIcon} />
            <span className={s.buy_in__rowLabel}>Game type:</span>
            <span className={s.buy_in__rowValue}>NL Hold’em 2/4</span>
          </div>

          <div className={s.buy_in__rowGrid}>
            <img src={chip_gold} alt='' className={s.buy_in__rowIcon} />
            <span className={s.buy_in__rowLabel}>Available balance:</span>
          </div>
        </div>

        <div className={s.buy_in__balances}>
          {moneyType === MONEY_TYPES.REAL && (
            <div className={s.buy_in__balanceRow}>
              <span className={s.buy_in__rowLabel}>Real money:</span>
              <span className={s.buy_in__rowValue}>${REAL_MONEY_BALANCE}</span>
            </div>
          )}
          {moneyType === MONEY_TYPES.CASH && (
            <>
              <div className={s.buy_in__balanceRow}>
                <span className={s.buy_in__rowLabel}>Real money:</span>
                <span className={s.buy_in__rowValue}>${REAL_MONEY_BALANCE}</span>
              </div>
              <div className={s.buy_in__balanceRow}>
                <span className={s.buy_in__rowLabel}>Cash money:</span>
                <span className={s.buy_in__rowValueGold}>
                  C${CASH_MONEY_BALANCE}
                </span>
              </div>
            </>
          )}
        </div>

        <div className={s.buy_in__charge}>
          <div className={s.buy_in__rowGrid}>
            <img src={card} alt='' className={s.buy_in__rowIcon} />
            <span className={s.buy_in__rowLabel}>You will be charged:</span>
            <span className={s.buy_in__rowValue}>${displayAmount}</span>
          </div>
        </div>

        <AmountField amount={amount} onChange={setAmount} />

        <NumberOfTables count={numberOfTables} onChange={setNumberOfTables} />

        <div className={s.buy_in__footer}>
          <button
            type="button"
            className={s.buy_in__btn_cancel}
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={s.buy_in__btn_ok}
            onClick={handleOk}
          >
            Ok
          </button>
        </div>
      </div>
    </div>
  );
}

export default BuyIn;
