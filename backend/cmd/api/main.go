package main

import (
	"database/sql"
	"log"
	"os"

	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq"

	"github.com/aapkakabadi/backend/internal/delivery/http"
	"github.com/aapkakabadi/backend/internal/repository"
	"github.com/aapkakabadi/backend/internal/usecase"
)

func main() {
	// 1. Connect to Database (Hardcoded connection string for now, usually from ENV)
	dbConnString := "host=localhost port=5432 user=postgres password=postgres dbname=aapkakabadi sslmode=disable"
	if os.Getenv("DATABASE_URL") != "" {
		dbConnString = os.Getenv("DATABASE_URL")
	}

	db, err := sql.Open("postgres", dbConnString)
	if err != nil {
		log.Fatalf("failed to connect to db: %v", err)
	}
	defer db.Close()

	if err := db.Ping(); err != nil {
		log.Fatalf("failed to ping db: %v", err)
	}

	// 2. Initialize Repositories
	userRepo := repository.NewPostgresUserRepository(db)
	scrapTypeRepo := repository.NewPostgresScrapTypeRepository(db)
	pickupRepo := repository.NewPostgresPickupRepository(db)
	complaintRepo := repository.NewPostgresComplaintRepository(db)

	// 3. Initialize Usecases
	authUC := usecase.NewAuthUsecase(userRepo)
	scrapTypeUC := usecase.NewScrapTypeUsecase(scrapTypeRepo)
	pickupUC := usecase.NewPickupUsecase(pickupRepo)
	complaintUC := usecase.NewComplaintUsecase(complaintRepo)

	// 4. Initialize HTTP Router
	router := gin.Default()

	// CORS middleware (simplified)
	router.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE")
		
		// Prevent aggressive browser caching of API responses
		c.Writer.Header().Set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate")
		c.Writer.Header().Set("Pragma", "no-cache")
		c.Writer.Header().Set("Expires", "0")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	api := router.Group("/api/v1")

	http.NewAuthHandler(api, authUC)
	http.NewPickupHandler(api, pickupUC)
	http.NewScrapTypeHandler(api, scrapTypeUC)
	http.NewComplaintHandler(api, complaintUC)

	// 5. Start Server
	log.Println("Server listening on :8080")
	if err := router.Run(":8080"); err != nil {
		log.Fatalf("failed to run server: %v", err)
	}
}
