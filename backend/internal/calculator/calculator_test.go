package calculator

import (
	"errors"
	"math"
	"testing"
)

const epsilon = 1e-9

func TestAdd(t *testing.T) {
	tests := []struct {
		name string
		a    float64
		b    float64
		// operation string
		want float64
		// wantErr   error
	}{
		{"Natural numbers", 5, 3, 8},
		{"Whole numbers including negative numbers", -5, 3, -2},
		{"Both zero", 0, 0, 0},
		{"Both negative", -5, -3, -8},
		{"Decimal numbers", 0.1, 0.2, 0.3},
	}
	for idx, val := range tests {
		t.Run(val.name, func(t *testing.T) {
			got := Add(val.a, val.b)
			if math.IsNaN(got) || math.Abs(got-val.want) > epsilon {
				// t.Errorf("Result is bigger than allowed absolute tolerance gap")
				t.Errorf("#%d: Add(%f, %f) = %f; want %f", idx, val.a, val.b, got, val.want)
			}
		})
	}
}

func TestSubtract(t *testing.T) {
	tests := []struct {
		name string
		a    float64
		b    float64
		// operation string
		want float64
		// wantErr   error
	}{
		{"Regular subtraction", 3, 5, -2},
		{"Positive result", 5, 3, 2},
		{"Equal operands", 5, 5, 0},
	}
	for idx, val := range tests {
		t.Run(val.name, func(t *testing.T) {
			got := Subtract(val.a, val.b)
			if got != val.want {
				t.Errorf("#%d: Subtract(%f, %f) = %f; want %f", idx, val.a, val.b, got, val.want)
			}
		})
	}
}

func TestMultiply(t *testing.T) {
	tests := []struct {
		name string
		a    float64
		b    float64
		// operation string
		want float64
		// wantErr   error
	}{
		{"Multiplying negative numbers", -4, -3, 12},
		{"Multiplication by zero", 15, 0, 0},
		{"Multiplication of positive and negative", 5, -3, -15},
		{"Multiplication with decimal operand", 1.5, 2, 3},
	}
	for idx, val := range tests {
		t.Run(val.name, func(t *testing.T) {
			got := Multiply(val.a, val.b)
			if got != val.want {
				t.Errorf("#%d: Multiply(%f, %f) = %f; want %f", idx, val.a, val.b, got, val.want)
			}
		})
	}
}

func TestDivide(t *testing.T) {
	tests := []struct {
		name string
		a    float64
		b    float64
		// operation string
		want    float64
		wantErr error
	}{
		{"Division with natural numbers", 10, 2, 5, nil},
		{"Division with decimal quotient", 5, 2, 2.5, nil},
		{"Division with zero", 5, 0, 0, ErrDivisionByZero},
		{"Both zero", 0, 0, 0, ErrDivisionByZero},
		{"Zero dividend", 0, 5, 0, nil},
		{"Division with negative quotient", -10, 2, -5, nil},
		{"Both negative", -10, -2, 5, nil},
	}
	for idx, val := range tests {
		t.Run(val.name, func(t *testing.T) {
			got, err := Divide(val.a, val.b)
			if got != val.want {
				t.Errorf("#%d: Divide(%f, %f) = %f; want %f", idx, val.a, val.b, got, val.want)
			}
			if !errors.Is(err, val.wantErr) {
				t.Errorf(
					"Divide(%g, %g) error = %v, want %v",
					val.a, val.b, err, val.wantErr,
				)
			}
		})
	}
}
