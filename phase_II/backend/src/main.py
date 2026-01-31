from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import auth_router, task_router

app = FastAPI(title="Todo Web Application Backend API")

# Add CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(auth_router)
app.include_router(task_router)

@app.get("/")
def root():
    return {"message": "Todo Web Application Backend API is running successfully"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "message": "API is operational"}
