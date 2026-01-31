# Quickstart Guide: Todo Full-Stack Web Application

## Prerequisites
- Node.js 18+ (for frontend)
- Python 3.11+ (for backend)
- PostgreSQL (or Neon Serverless PostgreSQL account)
- Git

## Setup Instructions

### 1. Clone and Navigate
```bash
git clone <repository-url>
cd <repository-directory>
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your database and auth settings
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API and auth settings
```

### 4. Database Setup
```bash
# In backend directory
cd backend

# Run database migrations
alembic upgrade head

# Or initialize the database
python -c "from src.database.connection import engine; from src.models import User, Task; User.metadata.create_all(engine); Task.metadata.create_all(engine)"
```

### 5. Running the Application

#### Development Mode
```bash
# Terminal 1: Start backend
cd backend
uvicorn src.main:app --reload --port 8000

# Terminal 2: Start frontend
cd frontend
npm run dev
```

#### Environment Variables
**Backend (.env)**:
```
DATABASE_URL=postgresql://username:password@localhost/dbname
BETTER_AUTH_SECRET=your-secret-key-here
```

**Frontend (.env.local)**:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000/auth
```

## API Endpoints

### Authentication
- POST `/auth/register` - Register new user
- POST `/auth/login` - Login user
- POST `/auth/logout` - Logout user
- GET `/auth/me` - Get current user info

### Tasks
- GET `/api/tasks` - Get user's tasks
- POST `/api/tasks` - Create new task
- PUT `/api/tasks/{id}` - Update task
- DELETE `/api/tasks/{id}` - Delete task
- PATCH `/api/tasks/{id}/toggle-complete` - Toggle task completion

## Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm run test
```