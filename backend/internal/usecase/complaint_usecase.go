package usecase

import (
	"context"
	"github.com/aapkakabadi/backend/internal/domain"
)

type complaintUsecase struct {
	repo domain.ComplaintRepository
}

func NewComplaintUsecase(repo domain.ComplaintRepository) domain.ComplaintUsecase {
	return &complaintUsecase{repo: repo}
}

func (c *complaintUsecase) FileComplaint(ctx context.Context, userID string, pickupID *string, description string) (*domain.Complaint, error) {
	complaint := &domain.Complaint{
		UserID:      userID,
		PickupID:    pickupID,
		Description: description,
		Status:      domain.ComplaintOpen,
	}
	if err := c.repo.Create(ctx, complaint); err != nil {
		return nil, err
	}
	return complaint, nil
}

func (c *complaintUsecase) GetComplaintsByUser(ctx context.Context, userID string) ([]*domain.Complaint, error) {
	return c.repo.GetByUserID(ctx, userID)
}

func (c *complaintUsecase) GetAllComplaints(ctx context.Context) ([]*domain.Complaint, error) {
	return c.repo.GetAll(ctx)
}

func (c *complaintUsecase) UpdateComplaintStatus(ctx context.Context, id string, status domain.ComplaintStatus) error {
	return c.repo.UpdateStatus(ctx, id, status)
}
