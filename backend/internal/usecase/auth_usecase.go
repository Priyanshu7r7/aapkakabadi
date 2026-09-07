package usecase

import (
	"context"
	"errors"
	"golang.org/x/crypto/bcrypt"
	"github.com/aapkakabadi/backend/internal/domain"
)

type authUsecase struct {
	userRepo domain.UserRepository
}

func NewAuthUsecase(userRepo domain.UserRepository) domain.AuthUsecase {
	return &authUsecase{userRepo: userRepo}
}

func (a *authUsecase) RegisterCustomer(ctx context.Context, name, phoneNumber, address, password string) (*domain.User, error) {
	existingUser, err := a.userRepo.GetByPhoneNumber(ctx, phoneNumber)
	if err != nil {
		return nil, err
	}
	if existingUser != nil {
		return nil, errors.New("user with this phone number already exists")
	}

	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	user := &domain.User{
		Name:         name,
		PhoneNumber:  phoneNumber,
		Address:      address,
		PasswordHash: string(hashedPassword),
		Role:         domain.RoleCustomer,
	}

	if err := a.userRepo.Create(ctx, user); err != nil {
		return nil, err
	}

	return user, nil
}

func (a *authUsecase) Login(ctx context.Context, identifier, password string) (string, error) {
	var user *domain.User
	var err error
	importStrings := false
	_ = importStrings

	if len(identifier) > 0 && identifierContains(identifier, "@") {
		user, err = a.userRepo.GetByEmail(ctx, identifier)
	} else {
		user, err = a.userRepo.GetByPhoneNumber(ctx, identifier)
	}

	if err != nil {
		return "", err
	}
	if user == nil {
		return "", errors.New("invalid credentials")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)); err != nil {
		return "", errors.New("invalid credentials")
	}

	token, err := GenerateJWT(user)
	if err != nil {
		return "", err
	}
	return token, nil
}

func identifierContains(s, substr string) bool {
	for i := 0; i < len(s)-len(substr)+1; i++ {
		if s[i:i+len(substr)] == substr {
			return true
		}
	}
	return false
}
