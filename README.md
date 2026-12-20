# Sezzle Calculator

A React and TypeScript keypad sends two numbers to a Go HTTP API when the user presses **=**. The server performs all four arithmetic operations.

## Run locally

Use Go 1.27.5 (see `backend/go.mod`), Node.js 24 and npm. No database, API keys or environment files are needed. Run these commands from the repository root in two terminals.

**Terminal 1 · API**

```sh
cd backend
go run .
```

**Terminal 2 · Web app**

```sh
cd frontend
npm ci
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Vite forwards `/api` to http://127.0.0.1:3000. For example, press **4 8 × 2 . 5 =** to display **120**. Press **AC** to reset.

## HTTP API

Send a POST request with `Content-Type: application/json` and one JSON object containing two numbers, `a` and `b`.

```sh
curl -i http://127.0.0.1:3000/api/multiply \
  -H 'Content-Type: application/json' \
  -d '{"a":48,"b":2.5}'
```

| Path | Body | Status | Response |
| --- | --- | --- | --- |
| /api/add | `{"a":5,"b":3}` | 200 | `{"result":8}` |
| /api/subtract | `{"a":3,"b":5}` | 200 | `{"result":-2}` |
| /api/multiply | `{"a":48,"b":2.5}` | 200 | `{"result":120}` |
| /api/divide | `{"a":0,"b":5}` | 200 | `{"result":0}` |
| /api/divide | `{"a":5,"b":0}` | 422 | `{"error":"division by zero"}` |
| /api/add | `{"a":5}` | 400 | `{"error":"both operands are required"}` |
| /api/add | `{"a":"5","b":3}` | 400 | `{"error":"invalid JSON body"}` |

The handlers also reject unknown fields, malformed JSON, null operands and multiple JSON values. Pointer fields distinguish zero from a missing number. The calculator package defines the division error and the HTTP handler maps it to 422.

## Design and assumptions

- One calculator hook shares state between the display and keypad. A pure reducer keeps inputs as strings to preserve partial entries such as `0.`. The service posts numeric values and validates the response.
- Each calculation has one operator. Select a different operator before entering the second number to replace it. After a result, selecting an operator continues from that result. Typing a digit starts over. Use **±** to change the sign of the current operand.
- The hook ignores repeated evaluation during a request. **AC** invalidates the request token so a late result cannot overwrite a new calculation.
- Go float64 and JavaScript numbers use binary floating point. Results are displayed to 12 significant digits. Chained operations use the original value. This calculator does not provide exact decimal arithmetic.
- The development proxy runs with Vite. When serving the production build from `frontend/dist`, route `/api` to the Go service on the same origin.

## Verification

After installing the frontend dependencies, run each block from the repository root.

```sh
cd backend
go vet ./...
go test -coverprofile=coverage.out ./...
go tool cover -func=coverage.out
go tool cover -html=coverage.out -o coverage.html
```

```sh
cd frontend
npm run lint
npm test
npm run test:coverage
npm run build
```

See the [coverage report](COVERAGE.md) and [AI usage and prompt notes](PROMPTS.md).
