# Quickstart Guide: Todo In-Memory Python Console Application

**Feature**: 1-todo-app
**Date**: 2026-01-17
**Status**: Phase 1 Complete

## Prerequisites

- Python 3.13+ installed on your system
- Basic familiarity with command-line interfaces
- No external dependencies required (uses only Python standard library)

## Setup

1. Clone or download the project files
2. Navigate to the project directory containing `main.py`
3. Ensure you have Python 3.13+ available in your environment

## Running the Application

To start the todo application:

```bash
python main.py
```

The application will launch and present you with a menu of available options.

## Basic Usage

### Main Menu
Upon launching, you'll see a menu with the following options:
1. Add a new todo
2. View all todos
3. Update a todo
4. Mark a todo as completed
5. Delete a todo
6. Exit

### Adding a Todo
1. Select option 1 from the main menu
2. Enter your task description when prompted
3. The system will create the todo with a unique ID and pending status

### Viewing Todos
1. Select option 2 from the main menu
2. All todos will be displayed with their ID, description, and completion status
3. Completed todos will be marked appropriately

### Updating a Todo
1. Select option 3 from the main menu
2. Enter the ID of the todo you wish to update
3. Enter the new description for the todo
4. The system will update the description if the ID exists

### Marking as Completed
1. Select option 4 from the main menu
2. Enter the ID of the todo you wish to mark as completed
3. The system will update the status if the ID exists

### Deleting a Todo
1. Select option 5 from the main menu
2. Enter the ID of the todo you wish to delete
3. The system will remove the todo if the ID exists

## Important Notes

- All data is stored in memory only and will be lost when the application exits
- Unique IDs are automatically generated for each todo
- Invalid inputs will result in error messages and return to the main menu
- The application handles errors gracefully without crashing