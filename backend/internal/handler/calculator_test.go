package handler

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
)

type calcHandlerTestCase struct {
	name       string
	handler    http.HandlerFunc
	body       string
	wantStatus int
	wantBody   string
}

func runCalcHandlerTests(t *testing.T, tests []calcHandlerTestCase) {
	t.Helper()

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			req := httptest.NewRequest(
				http.MethodPost,
				"/",
				strings.NewReader(tc.body),
			)

			req.Header.Set("Content-Type", "application/json")

			rr := httptest.NewRecorder()

			tc.handler(rr, req)

			if rr.Code != tc.wantStatus {
				t.Errorf(
					"status = %d, want %d (body: %s)",
					rr.Code,
					tc.wantStatus,
					rr.Body.String(),
				)
			}

			gotCT := rr.Result().Header.Get("Content-Type")

			if gotCT != "application/json" {
				t.Errorf("Content-Type = %q, want application/json", gotCT)
			}

			var got, want any

			if err := json.Unmarshal(rr.Body.Bytes(), &got); err != nil {
				t.Fatalf("invalid JSON response: %v", err)
			}

			if err := json.Unmarshal([]byte(tc.wantBody), &want); err != nil {
				t.Fatalf("invalid expected JSON: %v", err)
			}

			if !reflect.DeepEqual(got, want) {
				t.Errorf("body = %v, want %v", got, want)
			}
		})
	}
}

func TestAdd(t *testing.T) {
	tests := []calcHandlerTestCase{
		{
			name:       "successful addition",
			handler:    Add,
			body:       `{"a":3,"b":5}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":8}`,
		},
		{
			name:       "negative and zero values",
			handler:    Add,
			body:       `{"a":-4,"b":0}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":-4}`,
		},
		{
			name:       "invalid json",
			handler:    Add,
			body:       `{"a":3,`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"invalid JSON body"}`,
		},
		{
			name:       "empty body",
			handler:    Add,
			body:       ``,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"invalid JSON body"}`,
		},
	}

	runCalcHandlerTests(t, tests)
}

func TestSubtract(t *testing.T) {
	tests := []calcHandlerTestCase{
		{
			name:       "successful subtraction with negative result",
			handler:    Subtract,
			body:       `{"a":3,"b":5}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":-2}`,
		},
		{
			name:       "successful subtraction with positive result",
			handler:    Subtract,
			body:       `{"a":10,"b":4}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":6}`,
		},
		{
			name:       "invalid json",
			handler:    Subtract,
			body:       `not-json`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"invalid JSON body"}`,
		},
		{
			name:       "wrong field types",
			handler:    Subtract,
			body:       `{"a":"three","b":5}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"invalid JSON body"}`,
		},
	}

	runCalcHandlerTests(t, tests)
}

func TestMultiply(t *testing.T) {
	tests := []calcHandlerTestCase{
		{
			name:       "multiplication with negative operands",
			handler:    Multiply,
			body:       `{"a":-4,"b":-3}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":12}`,
		},
		{
			name:       "multiplication with decimal operand",
			handler:    Multiply,
			body:       `{"a":2.5,"b":4}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":10}`,
		},
	}

	runCalcHandlerTests(t, tests)
}

func TestDivide(t *testing.T) {
	tests := []calcHandlerTestCase{
		{
			name:       "successful division",
			handler:    Divide,
			body:       `{"a":10,"b":2}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":5}`,
		},
		{
			name:       "decimal quotient",
			handler:    Divide,
			body:       `{"a":5,"b":2}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":2.5}`,
		},
		{
			name:       "zero dividend",
			handler:    Divide,
			body:       `{"a":0,"b":5}`,
			wantStatus: http.StatusOK,
			wantBody:   `{"result":0}`,
		},
		{
			name:       "division by zero",
			handler:    Divide,
			body:       `{"a":5,"b":0}`,
			wantStatus: http.StatusUnprocessableEntity,
			wantBody:   `{"error":"division by zero"}`,
		},
		{
			name:       "both operands are zero",
			handler:    Divide,
			body:       `{"a":0,"b":0}`,
			wantStatus: http.StatusUnprocessableEntity,
			wantBody:   `{"error":"division by zero"}`,
		},
		{
			name:       "missing second operand",
			handler:    Divide,
			body:       `{"a":5}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"both operands are required"}`,
		},
	}

	runCalcHandlerTests(t, tests)
}

func TestInvalidRequests(t *testing.T) {
	tests := []calcHandlerTestCase{
		{
			name:       "missing first operand",
			handler:    Add,
			body:       `{"b":5}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"both operands are required"}`,
		},
		{
			name:       "unknown field",
			handler:    Add,
			body:       `{"a":5,"b":3,"c":2}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"invalid JSON body"}`,
		},
		{
			name:       "multiple JSON objects",
			handler:    Add,
			body:       `{"a":1,"b":2} {}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"request body must contain a single JSON object"}`,
		},
		{
			name:       "null operand",
			handler:    Add,
			body:       `{"a":5,"b":null}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"both operands are required"}`,
		},
		{
			name:       "empty JSON object",
			handler:    Add,
			body:       `{}`,
			wantStatus: http.StatusBadRequest,
			wantBody:   `{"error":"both operands are required"}`,
		},
	}

	runCalcHandlerTests(t, tests)
}
