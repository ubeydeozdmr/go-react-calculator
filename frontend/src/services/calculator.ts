import type { Operation } from '../types/calculator';

interface CalculationRequest {
  a: number;
  b: number;
}

export async function calculate(
  operation: Operation,
  operands: CalculationRequest,
): Promise<number> {
  let res: Response;

  try {
    res = await fetch(`/api/${operation}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(operands),
    });
  } catch {
    throw new Error('Server unavailable');
  }

  if (res.status >= 500) {
    throw new Error('Server unavailable');
  }

  const data: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    if (
      data !== null &&
      typeof data === 'object' &&
      'error' in data &&
      typeof data.error === 'string'
    ) {
      throw new Error(data.error);
    }

    throw new Error('Calculation failed');
  }

  if (
    data === null ||
    typeof data !== 'object' ||
    !('result' in data) ||
    typeof data.result !== 'number' ||
    !Number.isFinite(data.result)
  ) {
    throw new Error('Invalid server response');
  }

  return data.result;
}
