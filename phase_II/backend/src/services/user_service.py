from sqlmodel import Session
from typing import Optional
from ..models.user import User, UserCreate, UserUpdate
from ..database.crud import (
    create_user as db_create_user,
    get_user_by_email as db_get_user_by_email,
    get_user_by_id as db_get_user_by_id,
    update_user as db_update_user,
    delete_user as db_delete_user
)


def create_user(session: Session, user_create: UserCreate) -> User:
    """Create a new user"""
    return db_create_user(session, user_create)


def get_user_by_email(session: Session, email: str) -> Optional[User]:
    """Get user by email"""
    return db_get_user_by_email(session, email)


def get_user_by_id(session: Session, user_id: int) -> Optional[User]:
    """Get user by ID"""
    return db_get_user_by_id(session, user_id)


def update_user(session: Session, user_id: int, user_update: UserUpdate) -> Optional[User]:
    """Update user information"""
    return db_update_user(session, user_id, user_update)


def delete_user(session: Session, user_id: int) -> bool:
    """Delete a user"""
    return db_delete_user(session, user_id)