from sqlmodel import Session, select
from typing import Optional
from ..models.user import User, UserCreate
from ..models.task import Task, TaskCreate, TaskUpdate
from passlib.context import CryptContext
import uuid

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

# User CRUD operations
def create_user(session: Session, user: UserCreate) -> User:
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        password_hash=hashed_password
    )
    session.add(db_user)
    session.commit()
    session.refresh(db_user)
    return db_user

def get_user_by_email(session: Session, email: str) -> Optional[User]:
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()
    return user

def get_user_by_id(session: Session, user_id: str) -> Optional[User]:
    statement = select(User).where(User.id == user_id)
    user = session.exec(statement).first()
    return user

def authenticate_user(session: Session, email: str, password: str) -> Optional[User]:
    user = get_user_by_email(session, email)
    if not user or not verify_password(password, user.password_hash):
        return None
    return user

# Task CRUD operations
def create_task(session: Session, task: TaskCreate, user_id: str) -> Task:
    db_task = Task(**task.model_dump(), user_id=user_id)
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

def get_tasks_by_user(session: Session, user_id: str) -> list[Task]:
    statement = select(Task).where(Task.user_id == user_id)
    tasks = session.exec(statement).all()
    return tasks

def get_task_by_id(session: Session, task_id: str, user_id: str) -> Optional[Task]:
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    task = session.exec(statement).first()
    return task

def update_task(session: Session, task_id: str, task_update: TaskUpdate, user_id: str) -> Optional[Task]:
    db_task = get_task_by_id(session, task_id, user_id)
    if not db_task:
        return None

    task_data = task_update.model_dump(exclude_unset=True)
    for key, value in task_data.items():
        setattr(db_task, key, value)

    db_task.updated_at = type(db_task).updated_at.default.arg()  # Update timestamp

    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

def delete_task(session: Session, task_id: str, user_id: str) -> bool:
    db_task = get_task_by_id(session, task_id, user_id)
    if not db_task:
        return False

    session.delete(db_task)
    session.commit()
    return True

def toggle_task_completion(session: Session, task_id: str, user_id: str) -> Optional[Task]:
    db_task = get_task_by_id(session, task_id, user_id)
    if not db_task:
        return None

    db_task.is_completed = not db_task.is_completed
    db_task.updated_at = type(db_task).updated_at.default.arg()  # Update timestamp

    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task