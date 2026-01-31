---
id: 1
title: "Create Project Constitution"
stage: constitution
date_iso: "2026-01-27"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "1-todo-app"
user: "User"
command: "sp.constitution"
labels: ["constitution", "setup", "governance"]
links:
  spec: "null"
  ticket: "null"
  adr: "null"
  pr: "null"
files_yaml:
  - ".specify/memory/constitution.md"
tests_yaml: []
---

# Prompt Text

```
//sp.constitution

Project: Todo Full-Stack Web Application (Hackathon Phase II)

Core principles:
- Spec-driven development using Agentic Dev Stack workflow
- Security-first authentication and authorization
- Clear separation of frontend, backend, and database responsibilities
- Maintainability and scalability of codebase
- No manual coding (Claude Code + Spec-Kit Plus only)

Key standards:
- All features must follow the written specs before implementation
- Authentication must be enforced on every API endpoint
- JWT tokens must be validated on the backend for every request
- Each user must only access their own data (strict user isolation)
- REST APIs must follow standard HTTP methods and status codes
- Input validation and error handling are mandatory

Technology constraints:
- Frontend: Next.js 16+ using App Router
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth with JWT
- Spec-driven tooling: Claude Code + Spec-Kit Plus

Security constraints:
- JWT tokens must be sent via Authorization: Bearer <token> header
- Shared secret (BETTER_AUTH_SECRET) must be used by frontend and backend
- Requests without valid JWT must return 401 Unauthorized
- Task ownership must be enforced at database query level
- No sensitive data stored in plaintext

API constraints:
- All endpoints require authentication after login
- Backend must decode JWT to extract user identity
- API routes must filter data by authenticated user ID
- Token expiry must be respected (e.g., 7 days)

Development workflow constraints:
- Follow the loop: Write spec → Generate plan → Break into tasks → Implement
- No skipping steps in the Agentic Dev Stack workflow
- Each phase must be verifiable and reviewable
- Prompts, plans, and iterations must be preserved

Success criteria:
- All basic-level Todo features implemented as a web application
- Multi-user support with secure authentication
- Fully functional REST API with JWT protection
- Persistent data stored in Neon PostgreSQL
- Responsisp.constitution
```

# Response Text

Created a comprehensive project constitution for the Todo Full-Stack Web Application at `.specify/memory/constitution.md`. The constitution includes:

- Six core principles covering spec-driven development, security-first approach, separation of concerns, maintainability, no manual coding constraint, and technology stack compliance
- Security requirements for JWT authentication and data isolation
- API standards for endpoint protection and user data filtering
- Development workflow guidelines following the Agentic Dev Stack approach
- Success criteria for the project
- Governance structure for managing the constitution

The constitution serves as the foundational governance document that supersedes all other development practices for the project.

# Outcome

Successfully created the project constitution file that establishes the core principles, standards, constraints, and governance for the Todo Full-Stack Web Application project. This will guide all future development activities and ensure consistency with the specified requirements.

# Evaluation

The constitution properly captures all the requirements specified in the user prompt, organizing them into clear, actionable principles that can guide the development process. The file is properly structured with version control information and follows the expected format.