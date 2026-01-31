---
name: backend-skill
description: Build and manage FastAPI backend routes, request/response handling, authentication integration, and database connectivity.
---

# Backend Skill – FastAPI Routes, APIs & Database Integration

## Instructions

- Build RESTful APIs using FastAPI
- Define clear request and response schemas
- Connect backend with database using SQLModel
- Integrate authentication and authorization
- Handle errors gracefully
- Follow spec-driven development

## Core Responsibilities

- **API Route Generation**
  - Create REST endpoints (GET, POST, PUT, PATCH, DELETE)
  - Follow `/api/` naming conventions
  - Match endpoints with specs

- **Request & Response Handling**
  - Validate input using Pydantic models
  - Return structured JSON responses
  - Use proper HTTP status codes
  - Handle invalid input and errors

- **Database Interaction**
  - Connect FastAPI with Neon PostgreSQL
  - Use SQLModel for all DB operations
  - Perform CRUD operations safely
  - Filter data by authenticated user

- **Authentication Integration**
  - Read JWT tokens from Authorization headers
  - Verify user identity
  - Enforce user-level data access
  - Reject unauthorized requests

## Best Practices

- Keep routes thin, move logic to services when needed
- Never trust client input without validation
- Use dependency injection for DB sessions
- Return consistent API responses
- Handle exceptions with `HTTPException`
- Keep backend stateless

## Example Structure (FastAPI)

```python
from fastapi import FastAPI, Depends, HTTPException
from sqlmodel import Session, select
from models import Task
from db import get_session

app = FastAPI()

@app.get("/api/tasks")
def get_tasks(session: Session = Depends(get_session)):
    tasks = session.exec(select(Task)).all()
    return tasks
