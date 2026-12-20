import type { Digit, Operation } from '../types/calculator';

interface KeypadProps {
  backspace: () => void;
  canEvaluate: boolean;
  clear: () => void;
  evaluate: () => Promise<void>;
  inputDecimal: () => void;
  inputDigit: (digit: Digit) => void;
  isLoading: boolean;
  selectOperator: (operation: Operation) => void;
  toggleSign: () => void;
}

export default function Keypad({
  backspace,
  canEvaluate,
  isLoading,
  clear,
  evaluate,
  inputDecimal,
  inputDigit,
  selectOperator,
  toggleSign,
}: KeypadProps) {
  return (
    <div className="keypad">
      <button className="key key--utility" onClick={clear}>
        AC
      </button>
      <button className="key key--utility" onClick={toggleSign}>
        &plusmn;
      </button>
      <button
        className="key key--utility"
        aria-label="Backspace"
        onClick={backspace}
      >
        &#9003;
      </button>
      <button
        className="key key--operator"
        onClick={() => selectOperator('divide')}
      >
        &divide;
      </button>
      <button className="key key--number" onClick={() => inputDigit('7')}>
        7
      </button>
      <button className="key key--number" onClick={() => inputDigit('8')}>
        8
      </button>
      <button className="key key--number" onClick={() => inputDigit('9')}>
        9
      </button>
      <button
        className="key key--operator"
        onClick={() => selectOperator('multiply')}
      >
        &times;
      </button>
      <button className="key key--number" onClick={() => inputDigit('4')}>
        4
      </button>
      <button className="key key--number" onClick={() => inputDigit('5')}>
        5
      </button>
      <button className="key key--number" onClick={() => inputDigit('6')}>
        6
      </button>
      <button
        className="key key--operator"
        onClick={() => selectOperator('subtract')}
      >
        &minus;
      </button>
      <button className="key key--number" onClick={() => inputDigit('1')}>
        1
      </button>
      <button className="key key--number" onClick={() => inputDigit('2')}>
        2
      </button>
      <button className="key key--number" onClick={() => inputDigit('3')}>
        3
      </button>
      <button
        className="key key--operator"
        onClick={() => selectOperator('add')}
      >
        +
      </button>
      <button
        className="key key--number key--expanded"
        onClick={() => inputDigit('0')}
      >
        0
      </button>
      <button className="key key--number" onClick={inputDecimal}>
        .
      </button>
      <button
        className="key key--equals"
        disabled={!canEvaluate || isLoading}
        onClick={evaluate}
      >
        =
      </button>
    </div>
  );
}
