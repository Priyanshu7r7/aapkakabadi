package domain

import "context"

type AuthUsecase interface {
	RegisterCustomer(ctx context.Context, name, phoneNumber, address, password string) (*User, error)
	Login(ctx context.Context, identifier, password string) (string, error) // Returns JWT token
}

type ScrapTypeUsecase interface {
	CreateScrapType(ctx context.Context, name string, rate float64) (*ScrapType, error)
	GetAllScrapTypes(ctx context.Context) ([]*ScrapType, error)
	UpdateRate(ctx context.Context, id string, newRate float64) error
	DeleteScrapType(ctx context.Context, id string) error
}

type PickupUsecase interface {
	SchedulePickup(ctx context.Context, userID, scrapTypeID string, approxWeight float64, address, phoneNumber string, scheduledDate string, timeSlot string) (*Pickup, error)
	GetPickupsByUser(ctx context.Context, userID string) ([]*Pickup, error)
	GetAllPickups(ctx context.Context) ([]*Pickup, error) // For admin
	UpdatePickupStatus(ctx context.Context, id string, status PickupStatus) error
	RatePickup(ctx context.Context, id string, userID string, rating int, feedback string) error
}

type ComplaintUsecase interface {
	FileComplaint(ctx context.Context, userID string, pickupID *string, description string) (*Complaint, error)
	GetComplaintsByUser(ctx context.Context, userID string) ([]*Complaint, error)
	GetAllComplaints(ctx context.Context) ([]*Complaint, error) // For admin
	UpdateComplaintStatus(ctx context.Context, id string, status ComplaintStatus) error
}
