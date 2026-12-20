import { useCalculator } from '../hooks/useCalculator';
import Display from './Display';
import Keypad from './Keypad';

export default function Calculator() {
  const {
    displayValue,
    expression,
    hasError,
    isLoading,
    canEvaluate,
    inputDigit,
    inputDecimal,
    selectOperator,
    toggleSign,
    backspace,
    clear,
    evaluate,
  } = useCalculator();

  return (
    <div className="calculator">
      <h1 className="title">Calculator</h1>

      <Display
        displayValue={displayValue}
        expression={expression}
        hasError={hasError}
      />

      <Keypad
        inputDigit={inputDigit}
        inputDecimal={inputDecimal}
        selectOperator={selectOperator}
        toggleSign={toggleSign}
        backspace={backspace}
        clear={clear}
        evaluate={evaluate}
        canEvaluate={canEvaluate}
        isLoading={isLoading}
      />
    </div>
  );
}
