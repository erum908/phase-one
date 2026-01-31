# Todo Full-Stack Web Application

A secure, multi-user todo application built with Next.js, FastAPI, and Neon PostgreSQL.

## Features

- User registration and authentication
- Create, read, update, and delete personal todo tasks
- Secure data isolation between users
- Responsive web interface
- JWT-based authentication

## Tech Stack

- **Frontend**: Next.js 16+ (App Router)
- **Backend**: Python FastAPI
- **Database**: Neon Serverless PostgreSQL
- **ORM**: SQLModel
- **Authentication**: Custom JWT implementation
- **Styling**: Tailwind CSS (via CDN or imported)

## Prerequisites

- Node.js 18+
- Python 3.11+
- PostgreSQL (or Neon PostgreSQL account)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

   Update the values in `.env` with your database credentials and a strong secret key.

6. Run the application:
   ```bash
   uvicorn src.main:app --reload --port 8000
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file from the example:
   ```bash
   cp .env.local.example .env.local
   ```

4. Update the `NEXT_PUBLIC_API_BASE_URL` in `.env.local` to match your backend URL.

5. Run the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/token` - Login and get access token
- `POST /auth/logout` - Logout (placeholder)
- `GET /auth/me` - Get current user info

### Tasks
- `GET /tasks/` - Get all tasks for the current user
- `POST /tasks/` - Create a new task
- `GET /tasks/{task_id}` - Get a specific task
- `PUT /tasks/{task_id}` - Update a task
- `DELETE /tasks/{task_id}` - Delete a task
- `PATCH /tasks/{task_id}/toggle` - Toggle task completion status

## Security Features

- JWT token-based authentication
- User data isolation (users can only access their own tasks)
- Input validation
- Password hashing with bcrypt

## Running Tests

Backend tests:
```bash
cd backend
pytest
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request