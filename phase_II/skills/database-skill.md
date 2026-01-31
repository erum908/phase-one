---
name: database-skill
description: Design and manage database schema, tables, and migrations for a full-stack application using SQLModel and Neon PostgreSQL.
---

# Database Skill – Schema, Tables & Migrations

## Instructions

- Design clean and scalable database schemas
- Create tables based on feature requirements
- Define proper relationships (one-to-many, foreign keys)
- Handle migrations safely
- Ensure compatibility with Neon Serverless PostgreSQL
- Follow SQLModel best practices

## Core Responsibilities

- **Schema Design**
  - Convert feature specs into database models
  - Choose correct data types
  - Define primary keys and foreign keys
  - Add indexes for performance

- **Table Creation**
  - Create tables using SQLModel models
  - Ensure naming consistency
  - Add default values and constraints

- **Migrations**
  - Plan schema changes carefully
  - Add new fields without breaking existing data
  - Handle updates and rollbacks logically

- **User Data Isolation**
  - Ensure every task is linked to a user
  - Enforce ownership at schema level where possible

## Best Practices

- Use UUID or auto-increment IDs consistently
- Never store plaintext passwords
- Always include `created_at` and `updated_at` fields
- Use indexes on frequently queried fields (e.g. `user_id`)
- Keep schema simple and readable
- Match database schema with API and feature specs

## Example Structure (SQLModel)

```python
from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional

class Task(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True)
    title: str
    description: Optional[str] = None
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
