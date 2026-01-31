---
name: auth-skill
description: Handle secure user authentication including signup, signin, password hashing, JWT tokens, and Better Auth integration.
---

# Auth Skill – Secure Authentication

## Instructions

1. **User Signup**
   - Validate email and password inputs
   - Hash passwords before storing
   - Prevent duplicate accounts
   - Store user securely in database

2. **User Signin**
   - Verify user credentials
   - Compare hashed passwords
   - Reject invalid login attempts
   - Return authentication token on success

3. **Password Security**
   - Use industry-standard hashing (bcrypt or argon2)
   - Never store plain-text passwords
   - Apply proper salt and cost factors
   - Protect against timing attacks

4. **JWT Token Management**
   - Generate JWT on successful login
   - Include user ID and expiry in token
   - Sign tokens using secret key
   - Verify JWT on every protected request
   - Handle token expiration correctly

5. **Better Auth Integration**
   - Use Better Auth on frontend for session handling
   - Enable JWT plugin in Better Auth config
   - Share secret key with backend
   - Attach JWT token to API requests
   - Keep frontend and backend auth in sync

---

## Security Best Practices

- Enforce strong password rules (min 8 characters)
- Limit login attempts (basic rate limiting)
- Use HTTPS only
- Store secrets in `.env` files
- Never expose secret keys to client-side code
- Return generic error messages (avoid user enumeration)

---

## When to Use This Skill

Use this skill when:
- Implementing signup or login flows
- Adding authentication to APIs
- Handling JWT-based authorization
- Integrating Better Auth with FastAPI
- Securing multi-user applications

---

## Expected Output

- Secure signup and signin functionality
- Properly hashed passwords
- Valid JWT tokens issued and verified
- Authenticated API routes
- User-specific data isolation
