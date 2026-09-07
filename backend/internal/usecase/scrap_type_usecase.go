package usecase

import (
	"context"
	"github.com/aapkakabadi/backend/internal/domain"
)

type scrapTypeUsecase struct {
	repo domain.ScrapTypeRepository
}

func NewScrapTypeUsecase(repo domain.ScrapTypeRepository) domain.ScrapTypeUsecase {
	return &scrapTypeUsecase{repo: repo}
}

func (s *scrapTypeUsecase) CreateScrapType(ctx context.Context, name string, rate float64) (*domain.ScrapType, error) {
	scrapType := &domain.ScrapType{
		Name:             name,
		CurrentRatePerKg: rate,
	}
	if err := s.repo.Create(ctx, scrapType); err != nil {
		return nil, err
	}
	return scrapType, nil
}

func (s *scrapTypeUsecase) GetAllScrapTypes(ctx context.Context) ([]*domain.ScrapType, error) {
	return s.repo.GetAll(ctx)
}

func (s *scrapTypeUsecase) UpdateRate(ctx context.Context, id string, newRate float64) error {
	return s.repo.UpdateRate(ctx, id, newRate)
}

func (s *scrapTypeUsecase) DeleteScrapType(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}
