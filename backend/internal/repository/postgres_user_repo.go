package repository

import (
	"context"
	"database/sql"
	"errors"
	"github.com/aapkakabadi/backend/internal/domain"
)

type postgresUserRepo struct {
	db *sql.DB
}

func NewPostgresUserRepository(db *sql.DB) domain.UserRepository {
	return &postgresUserRepo{
		db: db,
	}
}

func (p *postgresUserRepo) Create(ctx context.Context, user *domain.User) error {
	query := `
		INSERT INTO users (phone_number, email, name, address, role, password_hash)
		VALUES ($1, $2, $3, $4, $5, $6)
		RETURNING id, created_at, updated_at
	`
	err := p.db.QueryRowContext(ctx, query, user.PhoneNumber, user.Email, user.Name, user.Address, user.Role, user.PasswordHash).
		Scan(&user.ID, &user.CreatedAt, &user.UpdatedAt)
	return err
}

func (p *postgresUserRepo) GetByID(ctx context.Context, id string) (*domain.User, error) {
	query := `SELECT id, phone_number, email, name, address, role, password_hash, created_at, updated_at FROM users WHERE id = $1`
	user := &domain.User{}
	var nullEmail sql.NullString
	err := p.db.QueryRowContext(ctx, query, id).Scan(
		&user.ID, &user.PhoneNumber, &nullEmail, &user.Name, &user.Address, &user.Role, &user.PasswordHash, &user.CreatedAt, &user.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil // Or domain specific error
		}
		return nil, err
	}
	if nullEmail.Valid {
		user.Email = &nullEmail.String
	}
	return user, nil
}

func (p *postgresUserRepo) GetByPhoneNumber(ctx context.Context, phoneNumber string) (*domain.User, error) {
	query := `SELECT id, phone_number, email, name, address, role, password_hash, created_at, updated_at FROM users WHERE phone_number = $1`
	user := &domain.User{}
	var nullEmail sql.NullString
	err := p.db.QueryRowContext(ctx, query, phoneNumber).Scan(
		&user.ID, &user.PhoneNumber, &nullEmail, &user.Name, &user.Address, &user.Role, &user.PasswordHash, &user.CreatedAt, &user.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil // Not found
		}
		return nil, err
	}
	if nullEmail.Valid {
		user.Email = &nullEmail.String
	}
	return user, nil
}

func (p *postgresUserRepo) GetByEmail(ctx context.Context, email string) (*domain.User, error) {
	query := `SELECT id, phone_number, email, name, address, role, password_hash, created_at, updated_at FROM users WHERE email = $1`
	user := &domain.User{}
	var nullEmail sql.NullString
	err := p.db.QueryRowContext(ctx, query, email).Scan(
		&user.ID, &user.PhoneNumber, &nullEmail, &user.Name, &user.Address, &user.Role, &user.PasswordHash, &user.CreatedAt, &user.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil // Not found
		}
		return nil, err
	}
	if nullEmail.Valid {
		user.Email = &nullEmail.String
	}
	return user, nil
}
