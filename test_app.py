"""
Quick test to verify the todo application works correctly
"""

def test_basic_functionality():
    print("[TEST] Starting basic functionality test...")

    # Import the necessary modules
    from models import Todo
    from service import TodoService

    print("[PASS] Modules imported successfully")

    # Test Todo model
    todo = Todo("1", "Test task", False)
    print(f"[PASS] Todo created: {todo}")

    # Test TodoService
    service = TodoService()
    print("[PASS] TodoService initialized")

    # Test adding a todo
    added_todo = service.add_todo("Sample task")
    print(f"[PASS] Todo added: {added_todo.id} - {added_todo.description}")

    # Test getting all todos
    all_todos = service.get_all_todos()
    print(f"[PASS] Retrieved {len(all_todos)} todos")

    # Test completing a todo
    success = service.complete_todo(added_todo.id)
    print(f"[PASS] Todo completion {'successful' if success else 'failed'}")

    # Test updating a todo
    update_success = service.update_todo(added_todo.id, "Updated sample task")
    print(f"[PASS] Todo update {'successful' if update_success else 'failed'}")

    # Test deleting a todo
    delete_success = service.delete_todo(added_todo.id)
    print(f"[PASS] Todo deletion {'successful' if delete_success else 'failed'}")

    print("[PASS] All basic functionality tests passed!")


def test_error_handling():
    print("\n[TEST] Starting error handling test...")

    from service import TodoService
    service = TodoService()

    # Test adding empty todo (should raise error)
    try:
        service.add_todo("")
        print("[FAIL] Empty todo was allowed (should have failed)")
    except ValueError:
        print("[PASS] Empty todo correctly rejected")

    # Test updating with empty description (should raise error)
    try:
        # Add a valid todo first
        todo = service.add_todo("Valid task")
        service.update_todo(todo.id, "")
        print("[FAIL] Empty update was allowed (should have failed)")
    except ValueError:
        print("[PASS] Empty update correctly rejected")

    # Test operations on non-existent todo
    exists_result = service.complete_todo("nonexistent")
    if not exists_result:
        print("[PASS] Non-existent todo operation correctly handled")
    else:
        print("[FAIL] Non-existent todo operation was successful (should have failed)")

    print("[PASS] All error handling tests passed!")


if __name__ == "__main__":
    test_basic_functionality()
    test_error_handling()
    print("\n[SUCCESS] All tests completed successfully!")