package domain

import "context"

type UserRepository interface {
	Create(ctx context.Context, user *User) error
	GetByID(ctx context.Context, id string) (*User, error)
	GetByPhoneNumber(ctx context.Context, phoneNumber string) (*User, error)
	GetByEmail(ctx context.Context, email string) (*User, error)
}

type ScrapTypeRepository interface {
	Create(ctx context.Context, scrapType *ScrapType) error
	GetAll(ctx context.Context) ([]*ScrapType, error)
	UpdateRate(ctx context.Context, id string, newRate float64) error
	Delete(ctx context.Context, id string) error
}

type PickupRepository interface {
	Create(ctx context.Context, pickup *Pickup) error
	GetByID(ctx context.Context, id string) (*Pickup, error)
	GetByUserID(ctx context.Context, userID string) ([]*Pickup, error)
	GetAll(ctx context.Context) ([]*Pickup, error)
	UpdateStatus(ctx context.Context, id string, status PickupStatus) error
	RatePickup(ctx context.Context, id string, rating int, feedback string) error
}

type ComplaintRepository interface {
	Create(ctx context.Context, complaint *Complaint) error
	GetByID(ctx context.Context, id string) (*Complaint, error)
	GetByUserID(ctx context.Context, userID string) ([]*Complaint, error)
	GetAll(ctx context.Context) ([]*Complaint, error)
	UpdateStatus(ctx context.Context, id string, status ComplaintStatus) error
}
