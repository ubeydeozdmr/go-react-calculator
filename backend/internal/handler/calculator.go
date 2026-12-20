package handler

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"

	"example.com/calculator/internal/calculator"
)

type calculationRequest struct {
	A *float64 `json:"a"`
	B *float64 `json:"b"`
}

func decodeOperands(r *http.Request) (float64, float64, error) {
	var req calculationRequest
	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()

	if err := decoder.Decode(&req); err != nil {
		return 0, 0, errors.New("invalid JSON body")
	}

	if err := decoder.Decode(&struct{}{}); err != io.EOF {
		return 0, 0, errors.New("request body must contain a single JSON object")
	}

	if req.A == nil || req.B == nil {
		return 0, 0, errors.New("both operands are required")
	}

	return *req.A, *req.B, nil
}

func handleOperation(
	w http.ResponseWriter,
	r *http.Request,
	operation func(float64, float64) float64,
) {
	a, b, err := decodeOperands(r)

	if err != nil {
		writeError(w, http.StatusBadRequest, err.Error())
		return
	}

	result := operation(a, b)

	writeJSON(w, http.StatusOK, calculationResponse{Result: result})
}

func Add(w http.ResponseWriter, r *http.Request) {
	handleOperation(w, r, calculator.Add)
}

func Subtract(w http.ResponseWriter, r *http.Request) {
	handleOperation(w, r, calculator.Subtract)
}

func Multiply(w http.ResponseWriter, r *http.Request) {
	handleOperation(w, r, calculator.Multiply)
}

func Divide(w http.ResponseWriter, r *http.Request) {
	a, b, err := decodeOperands(r)

	if err != nil {
		writeError(w, http.StatusBadRequest, err.Error())
		return
	}

	result, err := calculator.Divide(a, b)

	if errors.Is(err, calculator.ErrDivisionByZero) {
		writeError(w, http.StatusUnprocessableEntity, err.Error())
		return
	}

	if err != nil {
		writeError(w, http.StatusInternalServerError, "internal server error")
		return
	}

	writeJSON(w, http.StatusOK, calculationResponse{Result: result})
}
