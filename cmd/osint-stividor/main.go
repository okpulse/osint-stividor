package main

import (
	"log"
	"os"
	"path/filepath"

	"github.com/okpulse/osint-stividor/internal/app"
)

func main() {
	cwd, err := os.Getwd()
	if err != nil {
		log.Fatal(err)
	}
	defaultRoot := filepath.Join(cwd, "projects")
	if err := app.Run("127.0.0.1:8765", defaultRoot); err != nil {
		log.Fatal(err)
	}
}
