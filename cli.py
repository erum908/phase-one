"""
Todo In-Memory Python Console Application
Console interface and menu system
"""

from service import TodoService
from models import Todo
from typing import Optional


def get_user_input(prompt: str) -> str:
    """
    Get sanitized user input.

    Args:
        prompt: The prompt to display to the user

    Returns:
        Sanitized user input string
    """
    return input(prompt).strip()


def display_menu():
    """Display the main menu options to the user."""
    print("\n" + "="*50)
    print("TODO APPLICATION - MAIN MENU")
    print("="*50)
    print("1. Add a new todo")
    print("2. View all todos")
    print("3. Update a todo")
    print("4. Mark a todo as completed")
    print("5. Delete a todo")
    print("6. Exit")
    print("-"*50)


def add_todo(service: TodoService):
    """
    Handle the add todo functionality.

    Args:
        service: The TodoService instance to use
    """
    print("\n--- ADD TODO ---")
    try:
        description = get_user_input("Enter the task description: ")

        if not description:
            print("[ERROR] Description cannot be empty!")
            return

        todo = service.add_todo(description)
        print(f"[SUCCESS] Added todo with ID: {todo.id}")
        print(f"   Description: {todo.description}")

    except ValueError as e:
        print(f"[ERROR] {e}")


def view_todos(service: TodoService):
    """
    Handle the view todos functionality.

    Args:
        service: The TodoService instance to use
    """
    print("\n--- VIEW ALL TODOS ---")
    todos = service.get_all_todos()

    if not todos:
        print("[INFO] No todos found.")
        return

    print(f"Found {len(todos)} todo(s):\n")
    for todo in todos:
        status_icon = "X" if todo.completed else "O"
        status_text = "COMPLETED" if todo.completed else "PENDING"
        print(f"[{status_icon}] [{todo.id[:8]}...] {todo.description} ({status_text})")


def update_todo(service: TodoService):
    """
    Handle the update todo functionality.

    Args:
        service: The TodoService instance to use
    """
    print("\n--- UPDATE TODO ---")

    if not service.get_all_todos():
        print("📝 No todos found. Nothing to update.")
        return

    view_todos(service)

    try:
        todo_id = get_user_input("Enter the ID of the todo to update: ").strip()

        if not todo_id:
            print("[ERROR] Todo ID cannot be empty!")
            return

        # Check if the todo exists
        todo = service.get_todo_by_id(todo_id)
        if not todo:
            print(f"[ERROR] Todo with ID '{todo_id}' not found!")
            return

        print(f"Current description: {todo.description}")
        new_description = get_user_input("Enter the new description: ")

        if not new_description:
            print("[ERROR] New description cannot be empty!")
            return

        success = service.update_todo(todo_id, new_description)
        if success:
            print("[SUCCESS] Todo updated successfully!")
        else:
            print("[ERROR] Failed to update todo!")

    except ValueError as e:
        print(f"[ERROR] {e}")


def complete_todo(service: TodoService):
    """
    Handle the complete todo functionality.

    Args:
        service: The TodoService instance to use
    """
    print("\n--- MARK TODO AS COMPLETED ---")

    if not service.get_all_todos():
        print("📝 No todos found. Nothing to complete.")
        return

    # Show only pending todos
    pending_todos = service.get_pending_todos()
    if not pending_todos:
        print("[INFO] All todos are already completed!")
        return

    print("Pending todos:")
    for todo in pending_todos:
        print(f"  [{todo.id[:8]}...] {todo.description}")

    todo_id = get_user_input("Enter the ID of the todo to mark as completed: ").strip()

    if not todo_id:
        print("[ERROR] Todo ID cannot be empty!")
        return

    success = service.complete_todo(todo_id)
    if success:
        print("[SUCCESS] Todo marked as completed!")
    else:
        print(f"[ERROR] Todo with ID '{todo_id}' not found!")


def delete_todo(service: TodoService):
    """
    Handle the delete todo functionality.

    Args:
        service: The TodoService instance to use
    """
    print("\n--- DELETE TODO ---")

    if not service.get_all_todos():
        print("📝 No todos found. Nothing to delete.")
        return

    view_todos(service)

    todo_id = get_user_input("Enter the ID of the todo to delete: ").strip()

    if not todo_id:
        print("[ERROR] Todo ID cannot be empty!")
        return

    # Confirm deletion
    todo = service.get_todo_by_id(todo_id)
    if not todo:
        print(f"[ERROR] Todo with ID '{todo_id}' not found!")
        return

    print(f"You are about to delete: {todo.description}")
    confirm = get_user_input("Are you sure? (yes/no): ").lower()

    if confirm in ['yes', 'y']:
        success = service.delete_todo(todo_id)
        if success:
            print("[SUCCESS] Todo deleted successfully!")
        else:
            print("[ERROR] Failed to delete todo!")
    else:
        print("[INFO] Deletion cancelled.")


def handle_menu_choice(choice: str, service: TodoService) -> bool:
    """
    Handle the user's menu choice.

    Args:
        choice: The user's menu choice
        service: The TodoService instance to use

    Returns:
        True if the application should continue, False to exit
    """
    try:
        if choice == "1":
            add_todo(service)
        elif choice == "2":
            view_todos(service)
        elif choice == "3":
            update_todo(service)
        elif choice == "4":
            complete_todo(service)
        elif choice == "5":
            delete_todo(service)
        elif choice == "6":
            print("[INFO] Thank you for using the Todo Application. Goodbye!")
            return False
        else:
            print("[ERROR] Invalid choice. Please select a number between 1-6.")
    except Exception as e:
        print(f"[ERROR] An unexpected error occurred: {e}")

    return True


def run_cli():
    """Run the main CLI loop."""
    service = TodoService()

    print("*** Welcome to the Todo Application! ***")

    while True:
        display_menu()
        choice = get_user_input("Select an option (1-6): ")

        if not choice:
            print("[ERROR] Please enter a valid option.")
            continue

        if not handle_menu_choice(choice, service):
            break


if __name__ == "__main__":
    run_cli()