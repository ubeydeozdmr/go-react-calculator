import { useReducer, useRef } from 'react';

import { calculatorReducer, initialState } from '../reducers/calculatorReducer';
import { calculate } from '../services/calculator';
import type { CalculatorState, Digit, Operation } from '../types/calculator';

const operatorSymbols: Record<Operation, string> = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
};

function getCalculation(state: CalculatorState) {
  const { phase, operator, firstOperand, secondOperand } = state;

  if (
    phase !== 'entering-second' ||
    operator === null ||
    firstOperand.trim() === '' ||
    secondOperand.trim() === ''
  ) {
    return null;
  }

  const a = Number(firstOperand);
  const b = Number(secondOperand);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;

  return { operator, operands: { a, b } };
}

function getDisplayValue(state: CalculatorState): string {
  switch (state.phase) {
    case 'entering-first':
    case 'operator-selected':
      return state.firstOperand || '0';
    case 'entering-second':
      return state.secondOperand || '0';
    case 'loading':
      return '…';
    case 'success':
      return state.result !== null ? formatResult(state.result) : '';
    case 'error':
      return state.error || 'Something went wrong';
  }
}

function getExpression(state: CalculatorState): string {
  const { firstOperand, operator, secondOperand, phase } = state;
  if (operator === null) return '';

  const prefix = `${firstOperand} ${operatorSymbols[operator]}`;
  if (phase === 'operator-selected' || phase === 'entering-second') {
    return prefix;
  }

  const right = secondOperand.startsWith('-')
    ? `(${secondOperand})`
    : secondOperand;

  return `${prefix} ${right} =`;
}

function formatResult(value: number): string {
  if (!Number.isFinite(value)) {
    return 'Invalid result';
  }

  return String(Number(value.toPrecision(12)));
}

export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);
  const activeRequest = useRef<symbol | null>(null);
  const calculation = getCalculation(state);

  function clear() {
    activeRequest.current = null;
    dispatch({ type: 'CLEAR' });
  }

  async function evaluate() {
    if (calculation === null || activeRequest.current !== null) return;

    const request = Symbol();
    activeRequest.current = request;
    dispatch({ type: 'CALCULATION_STARTED' });

    try {
      const result = await calculate(
        calculation.operator,
        calculation.operands,
      );
      if (activeRequest.current !== request) return;

      if (!Number.isFinite(result)) {
        throw new Error('Invalid calculation result');
      }

      dispatch({ type: 'CALCULATION_SUCCEEDED', result });
    } catch (error) {
      if (activeRequest.current !== request) return;

      const message = error instanceof Error ? error.message : '';
      dispatch({
        type: 'CALCULATION_FAILED',
        error:
          message === 'division by zero'
            ? 'Cannot divide by zero'
            : message || 'Calculation failed',
      });
    } finally {
      if (activeRequest.current === request) activeRequest.current = null;
    }
  }

  return {
    ...state,
    displayValue: getDisplayValue(state),
    expression: getExpression(state),
    isLoading: state.phase === 'loading',
    hasError: state.phase === 'error',
    canEvaluate: calculation !== null,
    inputDigit: (digit: Digit) => dispatch({ type: 'INPUT_DIGIT', digit }),
    inputDecimal: () => dispatch({ type: 'INPUT_DECIMAL' }),
    selectOperator: (operator: Operation) =>
      dispatch({ type: 'SELECT_OPERATOR', operator }),
    toggleSign: () => dispatch({ type: 'TOGGLE_SIGN' }),
    backspace: () => dispatch({ type: 'BACKSPACE' }),
    clear,
    evaluate,
  };
}
