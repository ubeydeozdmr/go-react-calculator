import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import App from '../App';

function deferredResponse() {
  let resolve!: (value: Response) => void;
  const promise = new Promise<Response>((done) => {
    resolve = done;
  });
  return { promise, resolve };
}

function setup() {
  const user = userEvent.setup();
  const request = vi.fn();
  vi.stubGlobal('fetch', request);
  render(<App />);
  const button = (name: string) => screen.getByRole('button', { name });
  const press = async (...keys: string[]) => {
    for (const key of keys) await user.click(button(key));
  };
  return {
    press,
    request,
    output: screen.getByRole('status'),
    equals: button('='),
  };
}

it('waits for equals and sends the edited operands to the API', async () => {
  const { press, request, output, equals } = setup();
  request.mockResolvedValue(Response.json({ result: 120 }));
  expect(output).toHaveTextContent(/^0$/);
  await press('4', '9', 'Backspace', '8', '×');
  expect(equals).toBeDisabled();
  await press('2', '.', '5');
  expect(output).toHaveTextContent('2.5');
  expect(request).not.toHaveBeenCalled();
  await press('=');
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith(
    '/api/multiply',
    expect.objectContaining({
      body: JSON.stringify({ a: 48, b: 2.5 }),
    }),
  );
  expect(screen.getByText('48 × 2.5 =')).toBeInTheDocument();
  expect(output).toHaveTextContent(/^120$/);
});

it('shows a rounded result and chains with full precision', async () => {
  const { press, request, output } = setup();
  request.mockResolvedValue(Response.json({ result: 0.30000000000000004 }));
  await press('.', '1', '+', '.', '2', '=');
  expect(output).toHaveTextContent(/^0\.3$/);
  await press('×', '1', '=');
  expect(request).toHaveBeenLastCalledWith(
    '/api/multiply',
    expect.objectContaining({
      body: JSON.stringify({ a: 0.30000000000000004, b: 1 }),
    }),
  );
});

it('distinguishes subtraction from negation', async () => {
  const { press, request, output } = setup();
  request.mockResolvedValue(Response.json({ result: 8 }));
  await press('5', '−', '3', '±', '=');
  expect(screen.getByText('5 − (-3) =')).toBeInTheDocument();
  expect(output).toHaveTextContent(/^8$/);
});

it('explains division by zero and accepts a fresh input', async () => {
  const { press, request, output } = setup();
  request.mockResolvedValue(
    Response.json({ error: 'division by zero' }, { status: 422 }),
  );
  await press('5', '÷', '0', '=');
  expect(output).toHaveTextContent('Cannot divide by zero');
  await press('6');
  expect(output).toHaveTextContent(/^6$/);
});

it('ignores a cleared request even while a new request is pending', async () => {
  const { press, request, output, equals } = setup();
  const first = deferredResponse();
  const second = deferredResponse();
  request
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);
  await press('2', '+', '3', '=', '=');
  expect(equals).toBeDisabled();
  expect(request).toHaveBeenCalledTimes(1);
  await press('AC', '4', '+', '3', '=');
  await act(async () => first.resolve(Response.json({ result: 5 })));
  expect(output).toHaveTextContent('…');
  second.resolve(Response.json({ result: 7 }));
  await waitFor(() => expect(output).toHaveTextContent(/^7$/));
});

it('shows a short message when the API is unavailable', async () => {
  const { press, request, output } = setup();
  request.mockResolvedValue(new Response(null, { status: 503 }));
  await press('7', '+', '1', '=');
  expect(output).toHaveTextContent('Server unavailable');
});
