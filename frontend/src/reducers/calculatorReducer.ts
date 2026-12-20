import type {
  CalculatorAction,
  CalculatorState,
  Digit,
} from '../types/calculator';

export const initialState: CalculatorState = {
  firstOperand: '',
  secondOperand: '',
  operator: null,
  result: null,
  error: null,
  phase: 'entering-first',
};

function appendDigit(operand: string, digit: Digit): string {
  if (operand === '0') return digit;
  if (operand === '-0') return `-${digit}`;
  return operand + digit;
}

function appendDecimal(operand: string): string {
  if (operand.includes('.')) return operand;
  if (operand === '') return '0.';
  if (operand === '-') return '-0.';
  return `${operand}.`;
}

function toggleSign(operand: string): string {
  if (operand === '') return '-0';

  return operand.startsWith('-') ? operand.slice(1) : `-${operand}`;
}

function removeLastDigit(operand: string): string {
  const next = operand.slice(0, -1);

  return next === '-' ? '' : next;
}

function updateOperand(
  state: CalculatorState,
  update: (operand: string) => string,
): CalculatorState {
  switch (state.phase) {
    case 'entering-first':
      return {
        ...state,
        firstOperand: update(state.firstOperand),
      };

    case 'operator-selected':
      return {
        ...state,
        secondOperand: update(''),
        phase: 'entering-second',
      };

    case 'entering-second':
      return {
        ...state,
        secondOperand: update(state.secondOperand),
      };

    case 'success':
    case 'error':
      return {
        ...initialState,
        firstOperand: update(''),
      };

    case 'loading':
      return state;
  }
}

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState {
  switch (action.type) {
    case 'INPUT_DIGIT':
      return updateOperand(state, (operand) =>
        appendDigit(operand, action.digit),
      );

    case 'INPUT_DECIMAL':
      return updateOperand(state, appendDecimal);

    case 'SELECT_OPERATOR':
      switch (state.phase) {
        case 'entering-first':
          if (state.firstOperand === '' || state.firstOperand === '-') {
            return state;
          }
          return {
            ...state,
            operator: action.operator,
            phase: 'operator-selected',
          };
        case 'operator-selected':
          return {
            ...state,
            operator: action.operator,
          };
        case 'success':
          if (state.result === null) return state;
          return {
            ...initialState,
            firstOperand: String(state.result),
            operator: action.operator,
            phase: 'operator-selected',
          };
        default:
          return state;
      }

    case 'TOGGLE_SIGN':
      switch (state.phase) {
        case 'entering-first':
          return {
            ...state,
            firstOperand: toggleSign(state.firstOperand),
          };
        case 'operator-selected':
          return {
            ...state,
            secondOperand: toggleSign(''),
            phase: 'entering-second',
          };
        case 'entering-second':
          return {
            ...state,
            secondOperand: toggleSign(state.secondOperand),
          };
        default:
          return state;
      }

    case 'BACKSPACE':
      switch (state.phase) {
        case 'entering-first':
          return {
            ...state,
            firstOperand: removeLastDigit(state.firstOperand),
          };
        case 'operator-selected':
          return {
            ...state,
            operator: null,
            phase: 'entering-first',
          };
        case 'entering-second': {
          const secondOperand = removeLastDigit(state.secondOperand);

          return {
            ...state,
            secondOperand,
            phase:
              secondOperand === '' ? 'operator-selected' : 'entering-second',
          };
        }
        default:
          return state;
      }

    case 'CLEAR':
      return initialState;

    case 'CALCULATION_STARTED':
      if (
        state.phase !== 'entering-second' ||
        state.operator === null ||
        state.secondOperand === '' ||
        state.secondOperand === '-'
      ) {
        return state;
      }
      return {
        ...state,
        phase: 'loading',
        error: null,
      };

    case 'CALCULATION_SUCCEEDED':
      if (state.phase !== 'loading') return state;
      return {
        ...state,
        phase: 'success',
        result: action.result,
        error: null,
      };

    case 'CALCULATION_FAILED':
      if (state.phase !== 'loading') return state;
      return {
        ...state,
        phase: 'error',
        result: null,
        error: action.error,
      };
  }
}
