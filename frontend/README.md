# Sezzle Calculator Assignment - Frontend

Open the URL printed by Vite (normally http://localhost:5173). Vite forwards `/api` to http://127.0.0.1:3000. For example, press **4 8 × 2 . 5 =** to display **120**. Press **AC** to reset.

## Vitest with V8

22 tests passed across three files. Reducer tests cover editing and phase transitions. Service tests check request serialization, network failures and unexpected response bodies. Component tests use jsdom, React Testing Library and a mocked fetch to exercise the keypad, display and asynchronous updates.

| Metric     | Covered | Total | Coverage |
| ---------- | ------: | ----: | -------: |
| Statements |     140 |   147 |   95.23% |
| Branches   |     124 |   138 |   89.85% |
| Functions  |      39 |    39 |     100% |
| Lines      |     129 |   131 |   98.47% |

| Source                        | Statements | Branches | Functions |  Lines |
| ----------------------------- | ---------: | -------: | --------: | -----: |
| App.tsx                       |       100% |     100% |      100% |   100% |
| components/Calculator.tsx     |       100% |     100% |      100% |   100% |
| components/Display.tsx        |       100% |   83.33% |      100% |   100% |
| components/Keypad.tsx         |       100% |     100% |      100% |   100% |
| hooks/useCalculator.ts        |      90.9% |   80.76% |      100% | 95.91% |
| reducers/calculatorReducer.ts |     96.55% |   95.08% |      100% |   100% |
| services/calculator.ts        |       100% |     100% |      100% |   100% |
