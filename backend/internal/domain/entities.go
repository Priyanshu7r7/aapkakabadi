package domain

import (
	"time"
)

type Role string

const (
	RoleCustomer Role = "CUSTOMER"
	RoleAdmin    Role = "ADMIN"
)

type PickupStatus string

const (
	StatusPending   PickupStatus = "PENDING"
	StatusCompleted PickupStatus = "COMPLETED"
	StatusCancelled PickupStatus = "CANCELLED"
)

type ComplaintStatus string

const (
	ComplaintOpen     ComplaintStatus = "OPEN"
	ComplaintResolved ComplaintStatus = "RESOLVED"
)

type User struct {
	ID           string    `json:"id"`
	PhoneNumber  string    `json:"phone_number"`
	Email        *string   `json:"email,omitempty"`
	Name         string    `json:"name"`
	Address      string    `json:"address"`
	Role         Role      `json:"role"`
	PasswordHash string    `json:"-"` // Don't expose password hash in JSON
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

type ScrapType struct {
	ID              string    `json:"id"`
	Name            string    `json:"name"`
	CurrentRatePerKg float64   `json:"current_rate_per_kg"`
	CreatedAt       time.Time `json:"created_at"`
	UpdatedAt       time.Time `json:"updated_at"`
}

type Pickup struct {
	ID             string       `json:"id"`
	UserID         string       `json:"user_id"`
	ScrapTypeID    string       `json:"scrap_type_id"`
	ApproxWeightKg float64      `json:"approx_weight_kg"`
	Address        string       `json:"address"`
	PhoneNumber    string       `json:"phone_number"`
	ScheduledDate  time.Time    `json:"scheduled_date"`
	TimeSlot       string       `json:"time_slot"`
	Status         PickupStatus `json:"status"`
	Rating         *int         `json:"rating,omitempty"`
	Feedback       *string      `json:"feedback,omitempty"`
	CreatedAt      time.Time    `json:"created_at"`
	UpdatedAt      time.Time    `json:"updated_at"`

	// Relational data (optional based on query)
	User      *User      `json:"user,omitempty"`
	ScrapType *ScrapType `json:"scrap_type,omitempty"`
}

type Complaint struct {
	ID          string          `json:"id"`
	UserID      string          `json:"user_id"`
	PickupID    *string         `json:"pickup_id,omitempty"` // Pointer because it can be null
	Description string          `json:"description"`
	Status      ComplaintStatus `json:"status"`
	CreatedAt   time.Time       `json:"created_at"`
	UpdatedAt   time.Time       `json:"updated_at"`

	// Relational data
	User   *User   `json:"user,omitempty"`
	Pickup *Pickup `json:"pickup,omitempty"`
}
