# Data Model: Todo In-Memory Python Console Application

**Feature**: 1-todo-app
**Date**: 2026-01-17
**Status**: Phase 1 Complete

## Todo Entity Definition

### Attributes
- **id** (str or int): Unique identifier for each todo item
  - Type: String (UUID format) or Integer (auto-incrementing)
  - Constraints: Must be unique within the application session
  - Generation: Automatically generated upon creation

- **description** (str): The text describing the task
  - Type: String
  - Constraints: Cannot be empty or whitespace-only
  - Max Length: 1000 characters (reasonable limit to prevent memory issues)

- **completed** (bool): Status indicating if the task is completed
  - Type: Boolean
  - Values: True (completed) or False (pending)
  - Default: False (new todos are pending by default)

### Methods
- `__init__(self, id, description, completed=False)`: Constructor
- `__str__(self)`: String representation for display
- `mark_completed(self)`: Set completed status to True
- `update_description(self, new_description)`: Update the description

## In-Memory Storage Structure

### Todo Collection
- **Type**: Dictionary mapping ID to Todo objects
- **Key**: Unique ID (string or integer)
- **Value**: Todo object instance
- **Access Pattern**: Direct lookup by ID (O(1))

### Example Structure
```python
todos = {
    "1": Todo(id="1", description="Buy groceries", completed=False),
    "2": Todo(id="2", description="Walk the dog", completed=True),
    "3": Todo(id="3", description="Finish report", completed=False)
}
```

## Data Access Patterns

### Read Operations
- `get_todo(id)`: Retrieve specific todo by ID
- `get_all_todos()`: Retrieve all todos
- `get_pending_todos()`: Retrieve only incomplete todos
- `get_completed_todos()`: Retrieve only completed todos

### Write Operations
- `add_todo(todo)`: Add new todo to collection
- `update_todo(id, todo)`: Update existing todo
- `delete_todo(id)`: Remove todo from collection
- `mark_complete(id)`: Update completion status

## Validation Rules

### At Creation
- ID must be unique
- Description must not be empty or whitespace-only
- Completed status defaults to False

### At Update
- ID must exist in collection
- New description must not be empty or whitespace-only
- ID cannot be changed

### At Deletion
- ID must exist in collection
- Operation must succeed with confirmation