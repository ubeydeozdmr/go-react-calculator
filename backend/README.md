# Sezzle Calculator Assignment - Backend

## Backend Test Coverage

| Package         | Statement Coverage |
| --------------- | -----------------: |
| Calculator      |             100.0% |
| HTTP Handlers   |              87.5% |
| Overall Backend |              74.5% |

The backend tests cover arithmetic operations, request
validation, JSON responses, and error handling.

Overall coverage includes the application entry point
and HTTP server initialization, which are outside the
current unit test scope.

To reproduce the coverage report:

```bash
cd backend
go test -coverprofile=coverage.out ./...
go tool cover -func=coverage.out
go tool cover -html=coverage.out -o coverage.html
```
