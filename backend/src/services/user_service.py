from sqlmodel import Session
from typing import Optional
from ..models.user import User, UserCreate, UserResponse
from ..database.crud import create_user, get_user_by_email, authenticate_user

class UserService:
    def __init__(self, session: Session):
        self.session = session

    def create_user(self, user_create: UserCreate) -> UserResponse:
        """Create a new user"""
        # Check if user already exists
        existing_user = get_user_by_email(self.session, user_create.email)
        if existing_user:
            raise ValueError("Email already registered")

        # Create the user
        db_user = create_user(self.session, user_create)

        # Convert to response format
        return UserResponse(
            id=db_user.id,
            email=db_user.email,
            created_at=db_user.created_at,
            updated_at=db_user.updated_at,
            is_active=db_user.is_active
        )

    def authenticate_user(self, email: str, password: str) -> Optional[UserResponse]:
        """Authenticate a user with email and password"""
        user = authenticate_user(self.session, email, password)
        if not user:
            return None

        return UserResponse(
            id=user.id,
            email=user.email,
            created_at=user.created_at,
            updated_at=user.updated_at,
            is_active=user.is_active
        )

    def get_user_by_email(self, email: str) -> Optional[UserResponse]:
        """Get a user by email"""
        user = get_user_by_email(self.session, email)
        if not user:
            return None

        return UserResponse(
            id=user.id,
            email=user.email,
            created_at=user.created_at,
            updated_at=user.updated_at,
            is_active=user.is_active
        )