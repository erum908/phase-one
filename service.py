"""
Todo In-Memory Python Console Application
Business logic and data management
"""

from models import Todo
from typing import Dict, List, Optional
import uuid


class TodoService:
    """
    Service class to handle all todo operations.
    Manages the in-memory storage of todos and provides business logic.
    """

    def __init__(self):
        """Initialize the service with an empty in-memory storage."""
        self.todos: Dict[str, Todo] = {}

    def add_todo(self, description: str) -> Todo:
        """
        Create a new todo item with a unique ID and pending status.

        Args:
            description: The task description

        Returns:
            The created Todo object

        Raises:
            ValueError: If description is empty or whitespace only
        """
        if not description.strip():
            raise ValueError("Description cannot be empty or whitespace only")

        # Generate a unique ID
        todo_id = str(uuid.uuid4())

        # Create the new todo with pending status
        todo = Todo(id=todo_id, description=description.strip(), completed=False)

        # Store in the in-memory collection
        self.todos[todo_id] = todo

        return todo

    def get_all_todos(self) -> List[Todo]:
        """
        Retrieve all todos from storage.

        Returns:
            List of all Todo objects
        """
        return list(self.todos.values())

    def get_todo_by_id(self, todo_id: str) -> Optional[Todo]:
        """
        Retrieve a specific todo by its ID.

        Args:
            todo_id: The unique ID of the todo

        Returns:
            The Todo object if found, None otherwise
        """
        return self.todos.get(todo_id)

    def update_todo(self, todo_id: str, new_description: str) -> bool:
        """
        Update the description of an existing todo.

        Args:
            todo_id: The unique ID of the todo to update
            new_description: The new description

        Returns:
            True if update was successful, False if todo not found

        Raises:
            ValueError: If new description is empty or whitespace only
        """
        if not new_description.strip():
            raise ValueError("Description cannot be empty or whitespace only")

        todo = self.todos.get(todo_id)
        if todo:
            todo.update_description(new_description.strip())
            return True
        return False

    def complete_todo(self, todo_id: str) -> bool:
        """
        Mark a todo as completed.

        Args:
            todo_id: The unique ID of the todo to mark as completed

        Returns:
            True if completion was successful, False if todo not found
        """
        todo = self.todos.get(todo_id)
        if todo:
            todo.mark_completed()
            return True
        return False

    def delete_todo(self, todo_id: str) -> bool:
        """
        Remove a todo from the collection.

        Args:
            todo_id: The unique ID of the todo to delete

        Returns:
            True if deletion was successful, False if todo not found
        """
        if todo_id in self.todos:
            del self.todos[todo_id]
            return True
        return False

    def get_pending_todos(self) -> List[Todo]:
        """
        Retrieve only the pending (not completed) todos.

        Returns:
            List of pending Todo objects
        """
        return [todo for todo in self.todos.values() if not todo.completed]

    def get_completed_todos(self) -> List[Todo]:
        """
        Retrieve only the completed todos.

        Returns:
            List of completed Todo objects
        """
        return [todo for todo in self.todos.values() if todo.completed]