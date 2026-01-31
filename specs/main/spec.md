# In-Memory Console-Based Todo Application Specification

## Overview
A simple Python CLI application for managing todo items in memory with CRUD operations.

## Features

### 1. Add Todo
- Allow users to add new todo items
- Each todo should have:
  - Unique ID (auto-generated)
  - Title/description (user-provided)
  - Status (default: "pending")
  - Creation timestamp

### 2. View Todos
- List all todo items
- Show details: ID, title, status, creation time
- Option to filter by status (all, pending, completed)

### 3. Update Todo
- Allow updating todo title/description
- Allow changing todo status (pending/completed)

### 4. Delete Todo
- Remove a todo item by ID
- Confirm deletion with user

### 5. Mark Complete
- Quick action to mark todo as completed
- Should update status and potentially add completion timestamp

## Technical Requirements

### Data Storage
- In-memory only (lists/dictionaries)
- No file persistence
- Data reset on program restart

### User Interface
- Console-based menu system
- Clear prompts and error messages
- Simple navigation

### Error Handling
- Validate all user inputs
- Handle invalid menu choices
- Handle invalid todo IDs gracefully

## Output Format
- Plain text output
- Concise formatting
- Clear separation between items