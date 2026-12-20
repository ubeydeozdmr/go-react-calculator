package main

import (
	"log"
	"net/http"
	"time"

	"example.com/calculator/internal/handler"
)

func main() {
	// Read configuration
	const addr = ":3000"

	// Create router
	mux := http.NewServeMux()

	// Register routes
	mux.HandleFunc("POST /api/add", handler.Add)
	mux.HandleFunc("POST /api/subtract", handler.Subtract)
	mux.HandleFunc("POST /api/multiply", handler.Multiply)
	mux.HandleFunc("POST /api/divide", handler.Divide)

	// Configure HTTP server
	server := &http.Server{
		Addr:              addr,
		Handler:           mux,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	// Start server
	log.Printf("Server listening on %s", addr)
	log.Fatal(server.ListenAndServe())
}
