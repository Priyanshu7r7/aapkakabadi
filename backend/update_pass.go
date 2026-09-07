package main
import (
	"database/sql"
	"golang.org/x/crypto/bcrypt"
	_ "github.com/lib/pq"
)
func main() {
	db, err := sql.Open("postgres", "host=/var/run/postgresql dbname=aapkakabadi user=yakuza sslmode=disable")
	if err != nil { panic(err) }
	
	hash, _ := bcrypt.GenerateFromPassword([]byte("123456"), bcrypt.DefaultCost)
	_, err = db.Exec("UPDATE users SET password_hash = $1 WHERE phone_number = '7903055899'", string(hash))
	if err != nil { panic(err) }
}
