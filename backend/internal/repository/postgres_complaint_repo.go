package repository

import (
	"context"
	"database/sql"
	"github.com/aapkakabadi/backend/internal/domain"
)

type postgresComplaintRepo struct {
	db *sql.DB
}

func NewPostgresComplaintRepository(db *sql.DB) domain.ComplaintRepository {
	return &postgresComplaintRepo{
		db: db,
	}
}

func (p *postgresComplaintRepo) Create(ctx context.Context, complaint *domain.Complaint) error {
	query := `
		INSERT INTO complaints (user_id, pickup_id, description, status)
		VALUES ($1, $2, $3, $4)
		RETURNING id, created_at, updated_at
	`
	err := p.db.QueryRowContext(ctx, query,
		complaint.UserID, complaint.PickupID, complaint.Description, complaint.Status,
	).Scan(&complaint.ID, &complaint.CreatedAt, &complaint.UpdatedAt)
	return err
}

func (p *postgresComplaintRepo) GetByID(ctx context.Context, id string) (*domain.Complaint, error) {
	query := `SELECT id, user_id, pickup_id, description, status, created_at, updated_at FROM complaints WHERE id = $1`
	c := &domain.Complaint{}
	err := p.db.QueryRowContext(ctx, query, id).Scan(
		&c.ID, &c.UserID, &c.PickupID, &c.Description, &c.Status, &c.CreatedAt, &c.UpdatedAt,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}
	return c, nil
}

func (p *postgresComplaintRepo) GetByUserID(ctx context.Context, userID string) ([]*domain.Complaint, error) {
	query := `SELECT id, user_id, pickup_id, description, status, created_at, updated_at FROM complaints WHERE user_id = $1 ORDER BY created_at DESC`
	rows, err := p.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var complaints []*domain.Complaint
	for rows.Next() {
		c := &domain.Complaint{}
		if err := rows.Scan(&c.ID, &c.UserID, &c.PickupID, &c.Description, &c.Status, &c.CreatedAt, &c.UpdatedAt); err != nil {
			return nil, err
		}
		complaints = append(complaints, c)
	}
	return complaints, nil
}

func (p *postgresComplaintRepo) GetAll(ctx context.Context) ([]*domain.Complaint, error) {
	query := `
		SELECT c.id, c.user_id, c.pickup_id, c.description, c.status, c.created_at, c.updated_at,
		       u.name, u.phone_number
		FROM complaints c
		JOIN users u ON c.user_id = u.id
		ORDER BY c.created_at DESC
	`
	rows, err := p.db.QueryContext(ctx, query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var complaints []*domain.Complaint
	for rows.Next() {
		c := &domain.Complaint{User: &domain.User{}}
		if err := rows.Scan(
			&c.ID, &c.UserID, &c.PickupID, &c.Description, &c.Status, &c.CreatedAt, &c.UpdatedAt,
			&c.User.Name, &c.User.PhoneNumber,
		); err != nil {
			return nil, err
		}
		c.User.ID = c.UserID
		complaints = append(complaints, c)
	}
	return complaints, nil
}

func (p *postgresComplaintRepo) UpdateStatus(ctx context.Context, id string, status domain.ComplaintStatus) error {
	query := `UPDATE complaints SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`
	_, err := p.db.ExecContext(ctx, query, status, id)
	return err
}
