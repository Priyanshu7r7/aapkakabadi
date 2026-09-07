package usecase

import (
	"context"
	"time"
	"github.com/aapkakabadi/backend/internal/domain"
)

type pickupUsecase struct {
	pickupRepo domain.PickupRepository
}

func NewPickupUsecase(repo domain.PickupRepository) domain.PickupUsecase {
	return &pickupUsecase{pickupRepo: repo}
}

func (p *pickupUsecase) SchedulePickup(ctx context.Context, userID, scrapTypeID string, approxWeight float64, address, phoneNumber string, scheduledDate string, timeSlot string) (*domain.Pickup, error) {
	date, err := time.Parse("2006-01-02", scheduledDate)
	if err != nil {
		return nil, err
	}

	pickup := &domain.Pickup{
		UserID:         userID,
		ScrapTypeID:    scrapTypeID,
		ApproxWeightKg: approxWeight,
		Address:        address,
		PhoneNumber:    phoneNumber,
		ScheduledDate:  date,
		TimeSlot:       timeSlot,
		Status:         domain.StatusPending,
	}

	if err := p.pickupRepo.Create(ctx, pickup); err != nil {
		return nil, err
	}
	return pickup, nil
}

func (p *pickupUsecase) GetPickupsByUser(ctx context.Context, userID string) ([]*domain.Pickup, error) {
	return p.pickupRepo.GetByUserID(ctx, userID)
}

func (p *pickupUsecase) GetAllPickups(ctx context.Context) ([]*domain.Pickup, error) {
	return p.pickupRepo.GetAll(ctx)
}

func (p *pickupUsecase) UpdatePickupStatus(ctx context.Context, id string, status domain.PickupStatus) error {
	return p.pickupRepo.UpdateStatus(ctx, id, status)
}

func (p *pickupUsecase) RatePickup(ctx context.Context, id string, userID string, rating int, feedback string) error {
	// Optional validation: check if pickup belongs to user and is COMPLETED
	// pickup, err := p.pickupRepo.GetByID(ctx, id)
	// if err != nil { return err }
	// if pickup.UserID != userID || pickup.Status != domain.StatusCompleted { return errors.New("cannot rate this pickup") }
	return p.pickupRepo.RatePickup(ctx, id, rating, feedback)
}
