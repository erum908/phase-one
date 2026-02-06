from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List
from ..database.connection import get_session
from ..models.task import Task, TaskCreate, TaskRead, TaskUpdate
from ..services.task_service import (
    create_task, get_tasks_by_user_id, get_task_by_id_and_user,
    update_task, delete_task
)
from ..api.auth_routes import get_current_user
from ..models.user import UserRead

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("/", response_model=List[TaskRead])
def read_tasks(
    skip: int = 0,
    limit: int = 100,
    current_user: UserRead = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Retrieve tasks for the current user.
    """
    tasks = get_tasks_by_user_id(session, current_user.id, skip=skip, limit=limit)
    return tasks


@router.post("/", response_model=TaskRead)
def create_new_task(
    task: TaskCreate,
    current_user: UserRead = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the current user.
    """
    # Create task with the authenticated user's ID
    from ..models.task import Task
    task_obj = Task(
        title=task.title,
        description=task.description,
        is_completed=task.is_completed,
        user_id=current_user.id,
        created_at=None,  # Will be set by the default factory
        updated_at=None   # Will be set by the default factory
    )
    db_task = create_task(session, task_obj)
    return db_task


@router.get("/{task_id}", response_model=TaskRead)
def read_task(
    task_id: int,
    current_user: UserRead = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Get a specific task by ID for the current user.
    """
    db_task = get_task_by_id_and_user(session, task_id, current_user.id)
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )
    return db_task


@router.put("/{task_id}", response_model=TaskRead)
def update_existing_task(
    task_id: int,
    task_update: TaskUpdate,
    current_user: UserRead = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a specific task for the current user.
    """
    db_task = update_task(session, task_id, current_user.id, task_update)
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )
    return db_task


@router.delete("/{task_id}")
def delete_existing_task(
    task_id: int,
    current_user: UserRead = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task for the current user.
    """
    success = delete_task(session, task_id, current_user.id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )
    return {"message": "Task deleted successfully"}


@router.patch("/{task_id}/toggle", response_model=TaskRead)
def toggle_task_completion(
    task_id: int,
    current_user: UserRead = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Toggle the completion status of a specific task for the current user.
    """
    # First get the current task state
    db_task = get_task_by_id_and_user(session, task_id, current_user.id)
    if not db_task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or not owned by user"
        )

    # Update the completion status
    task_update = TaskUpdate(is_completed=not db_task.is_completed)
    updated_task = update_task(session, task_id, current_user.id, task_update)
    return updated_task