# Data Model: Todo Full-Stack Web Application

## Entities

### User
**Description**: Represents an individual user account with authentication credentials
**Fields**:
- id: UUID (Primary Key, auto-generated)
- email: String (Unique, Required, Valid email format)
- password_hash: String (Required, hashed using bcrypt)
- created_at: DateTime (Auto-generated timestamp)
- updated_at: DateTime (Auto-generated timestamp, updated on changes)
- is_active: Boolean (Default: true)

**Relationships**:
- One-to-Many: User → Tasks (user owns multiple tasks)

### Task
**Description**: Represents a todo item with title, description, completion status, and association to a specific user
**Fields**:
- id: UUID (Primary Key, auto-generated)
- title: String (Required, max 255 characters)
- description: Text (Optional, can be null)
- is_completed: Boolean (Default: false)
- user_id: UUID (Foreign Key, references User.id, Required)
- created_at: DateTime (Auto-generated timestamp)
- updated_at: DateTime (Auto-generated timestamp, updated on changes)

**Relationships**:
- Many-to-One: Task → User (task belongs to one user)

### Authentication Session (Implicit)
**Description**: Represents a user's authenticated state with JWT token and expiration (handled by Better Auth)
**Fields**:
- token: String (JWT token, managed by Better Auth)
- expires_at: DateTime (Token expiration time)
- user_id: UUID (Associated user)

## Validation Rules

### User Validation
- Email must be unique across all users
- Email must match standard email format
- Password must meet minimum strength requirements (8+ characters)
- User cannot be deactivated if they have active tasks

### Task Validation
- Title cannot be empty or whitespace only
- Task can only be marked completed if it exists and belongs to the authenticated user
- Task can only be modified/deleted by the user who created it
- Description length limited to 1000 characters maximum

## State Transitions

### Task State Transitions
- Pending → Completed (when user marks task as done)
- Completed → Pending (when user unmarks task as done)

## Indexes
- User.email: Unique index for fast authentication lookups
- Task.user_id: Index for efficient user-specific task retrieval
- Task.is_completed: Index for filtering completed tasks