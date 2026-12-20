import { describe, expect, it } from 'vitest';
import type { CalculatorAction, Digit } from '../types/calculator';
import { calculatorReducer, initialState } from './calculatorReducer';

function run(...actions: CalculatorAction[]) {
  return actions.reduce(calculatorReducer, initialState);
}

const digit = (digit: Digit): CalculatorAction => ({
  type: 'INPUT_DIGIT',
  digit,
});
const decimal = { type: 'INPUT_DECIMAL' } as const;
const sign = { type: 'TOGGLE_SIGN' } as const;
const erase = { type: 'BACKSPACE' } as const;
const add = { type: 'SELECT_OPERATOR', operator: 'add' } as const;
const start = { type: 'CALCULATION_STARTED' } as const;
const success = { type: 'CALCULATION_SUCCEEDED', result: 8 } as const;
const failure = { type: 'CALCULATION_FAILED', error: 'offline' } as const;
const pending = [digit('5'), add, digit('3'), start];

describe('calculatorReducer', () => {
  it('removes redundant zeros and keeps fractional zeros', () => {
    expect(
      run(digit('0'), digit('0'), digit('4'), decimal, decimal, digit('0'))
        .firstOperand,
    ).toBe('4.0');
    expect(run(decimal, digit('5')).firstOperand).toBe('0.5');
  });

  it('allows signs before digits on either side', () => {
    expect(run(sign, digit('2'), add, sign, digit('3'), sign)).toMatchObject({
      firstOperand: '-2',
      secondOperand: '3',
      phase: 'entering-second',
    });
  });

  it('only replaces an operator before the second input starts', () => {
    const divide = { type: 'SELECT_OPERATOR', operator: 'divide' } as const;
    expect(run(add, start)).toEqual(initialState);
    expect(run(digit('5'), add, divide, digit('2'), add).operator).toBe(
      'divide',
    );
  });

  it('deletes a negative operand, operator and first digit in order', () => {
    const actions = [digit('5'), add, digit('2'), sign, erase];
    expect(run(...actions)).toMatchObject({
      secondOperand: '',
      phase: 'operator-selected',
    });
    expect(run(...actions, erase)).toEqual(run(digit('5')));
    expect(run(...actions, erase, erase)).toEqual(initialState);
  });

  it('ignores edits while loading and late responses after clear', () => {
    expect(run(...pending, digit('9'), erase, add, sign)).toEqual(
      run(...pending),
    );
    expect(run(...pending, { type: 'CLEAR' }, success, failure)).toEqual(
      initialState,
    );
  });

  it('continues with a result or starts fresh on a new digit', () => {
    expect(run(...pending, success, add)).toEqual(run(digit('8'), add));
    expect(run(...pending, success, digit('1'))).toEqual(run(digit('1')));
  });

  it('recovers from an error on decimal input', () => {
    expect(run(...pending, failure)).toMatchObject({
      phase: 'error',
      error: 'offline',
    });
    expect(run(...pending, failure, decimal)).toEqual(run(decimal));
  });
});
