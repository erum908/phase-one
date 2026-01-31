"""
Todo In-Memory Python Console Application
Application entry point
"""

from cli import run_cli


def main():
    """
    Main application entry point.
    Initializes and runs the todo application.
    """
    print("[INFO] Starting Todo In-Memory Console Application...")
    run_cli()


if __name__ == "__main__":
    main()