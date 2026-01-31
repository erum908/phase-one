from sqlmodel import Session
from typing import List, Optional
from ..models.task import Task, TaskCreate, TaskUpdate
from ..database.crud import (
    create_task as db_create_task,
    get_tasks_by_user_id as db_get_tasks_by_user_id,
    get_task_by_id_and_user as db_get_task_by_id_and_user,
    update_task as db_update_task,
    delete_task as db_delete_task
)


def create_task(session: Session, task_create: TaskCreate) -> Task:
    """Create a new task for a user"""
    return db_create_task(session, task_create)


def get_tasks_by_user_id(session: Session, user_id: int, skip: int = 0, limit: int = 100) -> List[Task]:
    """Get all tasks for a specific user"""
    return db_get_tasks_by_user_id(session, user_id, skip, limit)


def get_task_by_id_and_user(session: Session, task_id: int, user_id: int) -> Optional[Task]:
    """Get a specific task by ID and user ID"""
    return db_get_task_by_id_and_user(session, task_id, user_id)


def update_task(session: Session, task_id: int, user_id: int, task_update: TaskUpdate) -> Optional[Task]:
    """Update a task for a specific user"""
    return db_update_task(session, task_id, user_id, task_update)


def delete_task(session: Session, task_id: int, user_id: int) -> bool:
    """Delete a task for a specific user"""
    return db_delete_task(session, task_id, user_id)