package main

import (
	"fmt"
	"golang.org/x/crypto/bcrypt"
)

func main() {
	hash, _ := bcrypt.GenerateFromPassword([]byte("AapkaSecureAdmin!2026"), bcrypt.DefaultCost)
	fmt.Println(string(hash))
}
