export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

export type CalculatorPhase =
  | 'entering-first'
  | 'operator-selected'
  | 'entering-second'
  | 'loading'
  | 'success'
  | 'error';

export interface CalculatorState {
  firstOperand: string;
  secondOperand: string;
  operator: Operation | null;
  result: number | null;
  error: string | null;
  phase: CalculatorPhase;
}

export type CalculatorAction =
  | { type: 'INPUT_DIGIT'; digit: Digit }
  | { type: 'INPUT_DECIMAL' }
  | { type: 'SELECT_OPERATOR'; operator: Operation }
  | { type: 'TOGGLE_SIGN' }
  | { type: 'BACKSPACE' }
  | { type: 'CLEAR' }
  | { type: 'CALCULATION_STARTED' }
  | { type: 'CALCULATION_SUCCEEDED'; result: number }
  | { type: 'CALCULATION_FAILED'; error: string };
