package repository

import (
	"context"
	"database/sql"
	"github.com/aapkakabadi/backend/internal/domain"
)

type postgresScrapTypeRepo struct {
	db *sql.DB
}

func NewPostgresScrapTypeRepository(db *sql.DB) domain.ScrapTypeRepository {
	return &postgresScrapTypeRepo{
		db: db,
	}
}

func (p *postgresScrapTypeRepo) Create(ctx context.Context, scrapType *domain.ScrapType) error {
	query := `
		INSERT INTO scrap_types (name, current_rate_per_kg)
		VALUES ($1, $2)
		RETURNING id, created_at, updated_at
	`
	err := p.db.QueryRowContext(ctx, query, scrapType.Name, scrapType.CurrentRatePerKg).
		Scan(&scrapType.ID, &scrapType.CreatedAt, &scrapType.UpdatedAt)
	return err
}

func (p *postgresScrapTypeRepo) GetAll(ctx context.Context) ([]*domain.ScrapType, error) {
	query := `SELECT id, name, current_rate_per_kg, created_at, updated_at FROM scrap_types ORDER BY name ASC`
	rows, err := p.db.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var types []*domain.ScrapType
	for rows.Next() {
		t := &domain.ScrapType{}
		if err := rows.Scan(&t.ID, &t.Name, &t.CurrentRatePerKg, &t.CreatedAt, &t.UpdatedAt); err != nil {
			return nil, err
		}
		types = append(types, t)
	}
	return types, nil
}

func (p *postgresScrapTypeRepo) UpdateRate(ctx context.Context, id string, newRate float64) error {
	query := `UPDATE scrap_types SET current_rate_per_kg = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`
	_, err := p.db.ExecContext(ctx, query, newRate, id)
	return err
}

func (p *postgresScrapTypeRepo) Delete(ctx context.Context, id string) error {
	query := `DELETE FROM scrap_types WHERE id = $1`
	_, err := p.db.ExecContext(ctx, query, id)
	return err
}
