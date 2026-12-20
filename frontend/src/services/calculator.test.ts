import { describe, expect, it, vi } from 'vitest';
import { calculate } from './calculator';

const operands = { a: -2.5, b: 0 };

describe('calculate', () => {
  it('posts numeric operands and accepts a zero result', async () => {
    const request = vi.fn().mockResolvedValue(Response.json({ result: 0 }));
    vi.stubGlobal('fetch', request);

    await expect(calculate('multiply', operands)).resolves.toBe(0);
    expect(request).toHaveBeenCalledWith('/api/multiply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(operands),
    });
  });

  it.each([
    [422, '{"error":"division by zero"}', 'division by zero'],
    [400, 'bad request', 'Calculation failed'],
    [502, '', 'Server unavailable'],
    [200, '', 'Invalid server response'],
    [200, '{"result":"0"}', 'Invalid server response'],
    [200, '{"result":1e400}', 'Invalid server response'],
    [200, '{}', 'Invalid server response'],
  ] as const)('handles HTTP %i with body %s', async (status, body, message) => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(body, { status })),
    );
    await expect(calculate('divide', operands)).rejects.toThrow(message);
  });

  it('handles a network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    await expect(calculate('add', operands)).rejects.toThrow(
      'Server unavailable',
    );
  });
});
