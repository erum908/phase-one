<!-- SYNC IMPACT REPORT
Version change: N/A -> 1.0.0
Modified principles: N/A (new constitution)
Added sections: All principles and sections
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated
  - .specify/templates/spec-template.md ✅ updated
  - .specify/templates/tasks-template.md ✅ updated
  - .specify/templates/commands/*.md ✅ reviewed
Follow-up TODOs: None
-->

# Todo Full-Stack Web Application Constitution

## Core Principles

### I. Spec-Driven Development (NON-NEGOTIABLE)
All development must follow the Agentic Dev Stack workflow: Write spec → Generate plan → Break into tasks → Implement. No manual coding without prior specification. Every feature must be documented in specs before implementation begins.

### II. Security-First Authentication and Authorization
Authentication must be enforced on every API endpoint using Better Auth with JWT tokens. JWT tokens must be validated on the backend for every request. Each user must only access their own data with strict user isolation enforced at both application and database levels.

### III. Clear Separation of Concerns
Frontend, backend, and database responsibilities must be clearly separated. Frontend handles presentation logic, backend manages business logic and authentication validation, and database layer manages data persistence and integrity. No cross-layer responsibilities without proper interfaces.

### IV. Maintainability and Scalability
Codebase must be designed for long-term maintenance and growth. Components should be modular, well-documented, and follow established patterns. Architecture must support scaling to accommodate increasing user load and feature complexity.

### V. No Manual Coding Constraint
All implementation must be done using Claude Code + Spec-Kit Plus tools. Manual coding outside of the specified toolchain is prohibited. All changes must follow the established development workflow without shortcuts.

### VI. Technology Stack Compliance
Implementation must strictly adhere to the designated technology stack: Next.js 16+ (App Router) for frontend, Python FastAPI for backend, SQLModel ORM for database access, Neon Serverless PostgreSQL for persistence, and Better Auth for authentication.

## Security Requirements

JWT tokens must be sent via Authorization: Bearer <token> header. Shared secret (BETTER_AUTH_SECRET) must be used consistently by frontend and backend. Requests without valid JWT must return 401 Unauthorized. Task ownership must be enforced at database query level. No sensitive data stored in plaintext.

## API Standards

All endpoints require authentication after login. Backend must decode JWT to extract user identity. API routes must filter data by authenticated user ID. Token expiry must be respected (e.g., 7 days). REST APIs must follow standard HTTP methods and status codes. Input validation and error handling are mandatory for all endpoints.

## Development Workflow

Follow the loop: Write spec → Generate plan → Break into tasks → Implement. No skipping steps in the Agentic Dev Stack workflow. Each phase must be verifiable and reviewable. Prompts, plans, and iterations must be preserved for audit and review purposes.

## Success Criteria

All basic-level Todo features must be implemented as a web application. Multi-user support with secure authentication must be functional. Fully functional REST API with JWT protection must be available. Persistent data stored in Neon PostgreSQL must be reliable. Application must be responsive and user-friendly.

## Governance

This constitution supersedes all other development practices. All code reviews must verify compliance with these principles. Any deviation from these principles requires explicit amendment to the constitution. Amendments require documentation of the change, approval from project stakeholders, and a migration plan for existing code. All development work must reference this constitution for guidance on architectural and implementation decisions.

**Version**: 1.0.0 | **Ratified**: 2026-01-27 | **Last Amended**: 2026-01-27