from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Routers import
from .api import auth_router, task_router

# Create FastAPI app
app = FastAPI(title="Authentication & User Isolation API")

# -----------------------
# CORS Middleware
# -----------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Development ke liye *, production mein frontend URL use karein
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------
# Include Routers
# -----------------------
app.include_router(auth_router)
app.include_router(task_router)

# -----------------------
# Root Endpoint
# -----------------------
@app.get("/")
def root():
    return {"message": "Authentication & User Isolation API is running successfully"}

# -----------------------
# Health Check
# -----------------------
@app.get("/health")
def health_check():
    return {"status": "healthy", "message": "API is operational"}
