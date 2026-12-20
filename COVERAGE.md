# Test coverage

## Backend · Go

| Scope | Statement coverage |
| --- | ---: |
| internal/calculator | 100.0% |
| internal/handler | 87.5% |
| main | 0.0% |
| **Overall** | **74.5%** |

Go tests exercise arithmetic, decoding and HTTP status, headers and response bodies with httptest. The suite calls handlers directly. Server startup and route registration are included in the denominator but are outside the unit tests. The remaining handler gaps include defensive error paths in Divide and writeJSON.

## Frontend · Vitest with V8

22 tests passed across three files. Reducer tests cover editing and phase transitions. Service tests check request serialization, network failures and unexpected response bodies. Component tests use jsdom, React Testing Library and a mocked fetch to exercise the keypad, display and asynchronous updates.

| Metric | Covered | Total | Coverage |
| --- | ---: | ---: | ---: |
| Statements | 140 | 147 | 95.23% |
| Branches | 124 | 138 | 89.85% |
| Functions | 39 | 39 | 100% |
| Lines | 129 | 131 | 98.47% |

| Source | Statements | Branches | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| App.tsx | 100% | 100% | 100% | 100% |
| components/Calculator.tsx | 100% | 100% | 100% | 100% |
| components/Display.tsx | 100% | 83.33% | 100% | 100% |
| components/Keypad.tsx | 100% | 100% | 100% | 100% |
| hooks/useCalculator.ts | 90.9% | 80.76% | 100% | 95.91% |
| reducers/calculatorReducer.ts | 96.55% | 95.08% | 100% | 100% |
| services/calculator.ts | 100% | 100% | 100% | 100% |

The frontend report includes application components, the hook, reducer and service. It excludes the DOM bootstrap, types, test setup and test files. Run the [verification commands](README.md#verification) to generate interactive reports at `backend/coverage.html` and `frontend/coverage/index.html`.

Separately, six HTTP requests through the running Vite proxy and Go server verified all four routes, a zero dividend, a zero divisor and a null operand. These checks do not contribute to the unit coverage figures.
