"""
Todo In-Memory Python Console Application
Data model definitions
"""

import uuid
from datetime import datetime
from typing import Dict, List, Optional


class Todo:
    """
    Represents a single todo item with id, description, and completion status.
    """

    def __init__(self, id: str, description: str, completed: bool = False):
        """
        Initialize a Todo instance.

        Args:
            id: Unique identifier for the todo
            description: The task description
            completed: Whether the task is completed (defaults to False)
        """
        self.id = id
        self.description = description
        self.completed = completed
        self.created_at = datetime.now()

    def mark_completed(self):
        """Mark the todo as completed."""
        self.completed = True

    def update_description(self, new_description: str):
        """Update the todo description."""
        if not new_description.strip():
            raise ValueError("Description cannot be empty or whitespace only")
        self.description = new_description

    def __str__(self):
        """
        String representation of the todo for display.

        Returns:
            Formatted string showing ID, description, and completion status
        """
        status = "X" if self.completed else "O"
        return f"[{status}] [{self.id}] {self.description}"

    def __repr__(self):
        """Developer-friendly representation of the todo."""
        return f"Todo(id='{self.id}', description='{self.description}', completed={self.completed})"