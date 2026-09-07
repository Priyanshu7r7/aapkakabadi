package repository

import (
	"context"
	"database/sql"
	"github.com/aapkakabadi/backend/internal/domain"
)

type postgresPickupRepo struct {
	db *sql.DB
}

func NewPostgresPickupRepository(db *sql.DB) domain.PickupRepository {
	return &postgresPickupRepo{
		db: db,
	}
}

func (p *postgresPickupRepo) Create(ctx context.Context, pickup *domain.Pickup) error {
	query := `
		INSERT INTO pickups (user_id, scrap_type_id, approx_weight_kg, address, phone_number, scheduled_date, time_slot, status)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
		RETURNING id, created_at, updated_at
	`
	err := p.db.QueryRowContext(ctx, query,
		pickup.UserID, pickup.ScrapTypeID, pickup.ApproxWeightKg, pickup.Address, pickup.PhoneNumber, pickup.ScheduledDate, pickup.TimeSlot, pickup.Status,
	).Scan(&pickup.ID, &pickup.CreatedAt, &pickup.UpdatedAt)
	return err
}

func (p *postgresPickupRepo) GetByID(ctx context.Context, id string) (*domain.Pickup, error) {
	query := `
		SELECT p.id, p.user_id, p.scrap_type_id, p.approx_weight_kg, p.address, p.phone_number, p.scheduled_date, p.time_slot, p.status, p.rating, p.feedback, p.created_at, p.updated_at,
		       s.name, s.current_rate_per_kg
		FROM pickups p
		JOIN scrap_types s ON p.scrap_type_id = s.id
		WHERE p.id = $1
	`
	pickup := &domain.Pickup{ScrapType: &domain.ScrapType{}}
	err := p.db.QueryRowContext(ctx, query, id).Scan(
		&pickup.ID, &pickup.UserID, &pickup.ScrapTypeID, &pickup.ApproxWeightKg, &pickup.Address, &pickup.PhoneNumber, &pickup.ScheduledDate, &pickup.TimeSlot, &pickup.Status, &pickup.Rating, &pickup.Feedback, &pickup.CreatedAt, &pickup.UpdatedAt,
		&pickup.ScrapType.Name, &pickup.ScrapType.CurrentRatePerKg,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}
	pickup.ScrapType.ID = pickup.ScrapTypeID
	return pickup, nil
}

func (p *postgresPickupRepo) GetByUserID(ctx context.Context, userID string) ([]*domain.Pickup, error) {
	query := `
		SELECT p.id, p.user_id, p.scrap_type_id, p.approx_weight_kg, p.address, p.phone_number, p.scheduled_date, p.time_slot, p.status, p.rating, p.feedback, p.created_at, p.updated_at,
		       s.name, s.current_rate_per_kg
		FROM pickups p
		JOIN scrap_types s ON p.scrap_type_id = s.id
		WHERE p.user_id = $1
		ORDER BY p.scheduled_date DESC
	`
	rows, err := p.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var pickups []*domain.Pickup
	for rows.Next() {
		pickup := &domain.Pickup{ScrapType: &domain.ScrapType{}}
		if err := rows.Scan(
			&pickup.ID, &pickup.UserID, &pickup.ScrapTypeID, &pickup.ApproxWeightKg, &pickup.Address, &pickup.PhoneNumber, &pickup.ScheduledDate, &pickup.TimeSlot, &pickup.Status, &pickup.Rating, &pickup.Feedback, &pickup.CreatedAt, &pickup.UpdatedAt,
			&pickup.ScrapType.Name, &pickup.ScrapType.CurrentRatePerKg,
		); err != nil {
			return nil, err
		}
		pickup.ScrapType.ID = pickup.ScrapTypeID
		pickups = append(pickups, pickup)
	}
	return pickups, nil
}

func (p *postgresPickupRepo) GetAll(ctx context.Context) ([]*domain.Pickup, error) {
	query := `
		SELECT p.id, p.user_id, p.scrap_type_id, p.approx_weight_kg, p.address, p.phone_number, p.scheduled_date, p.time_slot, p.status, p.rating, p.feedback, p.created_at, p.updated_at,
		       s.name, s.current_rate_per_kg, u.name, u.phone_number
		FROM pickups p
		JOIN scrap_types s ON p.scrap_type_id = s.id
		JOIN users u ON p.user_id = u.id
		ORDER BY p.created_at DESC
	`
	rows, err := p.db.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var pickups []*domain.Pickup
	for rows.Next() {
		pickup := &domain.Pickup{
			ScrapType: &domain.ScrapType{},
			User:      &domain.User{},
		}
		if err := rows.Scan(
			&pickup.ID, &pickup.UserID, &pickup.ScrapTypeID, &pickup.ApproxWeightKg, &pickup.Address, &pickup.PhoneNumber, &pickup.ScheduledDate, &pickup.TimeSlot, &pickup.Status, &pickup.Rating, &pickup.Feedback, &pickup.CreatedAt, &pickup.UpdatedAt,
			&pickup.ScrapType.Name, &pickup.ScrapType.CurrentRatePerKg,
			&pickup.User.Name, &pickup.User.PhoneNumber,
		); err != nil {
			return nil, err
		}
		pickup.ScrapType.ID = pickup.ScrapTypeID
		pickup.User.ID = pickup.UserID
		pickups = append(pickups, pickup)
	}
	return pickups, nil
}

func (p *postgresPickupRepo) UpdateStatus(ctx context.Context, id string, status domain.PickupStatus) error {
	query := `UPDATE pickups SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`
	_, err := p.db.ExecContext(ctx, query, status, id)
	return err
}

func (p *postgresPickupRepo) RatePickup(ctx context.Context, id string, rating int, feedback string) error {
	query := `UPDATE pickups SET rating = $1, feedback = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3`
	_, err := p.db.ExecContext(ctx, query, rating, feedback, id)
	return err
}
