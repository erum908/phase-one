from sqlmodel import Session
from typing import List, Optional
from ..models.task import Task, TaskCreate, TaskUpdate, TaskResponse
from ..database.crud import (
    create_task, get_tasks_by_user, get_task_by_id,
    update_task, delete_task, toggle_task_completion
)

class TaskService:
    def __init__(self, session: Session):
        self.session = session

    def create_task(self, task_create: TaskCreate, user_id: str) -> TaskResponse:
        """Create a new task for a user"""
        db_task = create_task(self.session, task_create, user_id)

        return TaskResponse(
            id=db_task.id,
            title=db_task.title,
            description=db_task.description,
            is_completed=db_task.is_completed,
            user_id=db_task.user_id,
            created_at=db_task.created_at,
            updated_at=db_task.updated_at
        )

    def get_tasks_by_user(self, user_id: str) -> List[TaskResponse]:
        """Get all tasks for a user"""
        db_tasks = get_tasks_by_user(self.session, user_id)

        return [
            TaskResponse(
                id=db_task.id,
                title=db_task.title,
                description=db_task.description,
                is_completed=db_task.is_completed,
                user_id=db_task.user_id,
                created_at=db_task.created_at,
                updated_at=db_task.updated_at
            )
            for db_task in db_tasks
        ]

    def get_task_by_id(self, task_id: str, user_id: str) -> Optional[TaskResponse]:
        """Get a specific task by ID for a user"""
        db_task = get_task_by_id(self.session, task_id, user_id)
        if not db_task:
            return None

        return TaskResponse(
            id=db_task.id,
            title=db_task.title,
            description=db_task.description,
            is_completed=db_task.is_completed,
            user_id=db_task.user_id,
            created_at=db_task.created_at,
            updated_at=db_task.updated_at
        )

    def update_task(self, task_id: str, task_update: TaskUpdate, user_id: str) -> Optional[TaskResponse]:
        """Update a specific task for a user"""
        db_task = update_task(self.session, task_id, task_update, user_id)
        if not db_task:
            return None

        return TaskResponse(
            id=db_task.id,
            title=db_task.title,
            description=db_task.description,
            is_completed=db_task.is_completed,
            user_id=db_task.user_id,
            created_at=db_task.created_at,
            updated_at=db_task.updated_at
        )

    def delete_task(self, task_id: str, user_id: str) -> bool:
        """Delete a specific task for a user"""
        return delete_task(self.session, task_id, user_id)

    def toggle_task_completion(self, task_id: str, user_id: str) -> Optional[TaskResponse]:
        """Toggle completion status of a task for a user"""
        db_task = toggle_task_completion(self.session, task_id, user_id)
        if not db_task:
            return None

        return TaskResponse(
            id=db_task.id,
            title=db_task.title,
            description=db_task.description,
            is_completed=db_task.is_completed,
            user_id=db_task.user_id,
            created_at=db_task.created_at,
            updated_at=db_task.updated_at
        )