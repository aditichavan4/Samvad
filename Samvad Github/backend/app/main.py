
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.speech import router as speech_router

app = FastAPI(
    title="SAMVAD API",
    description="Assistive Communication System",
    version="1.0.0"
)

# Frontend connection settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "project": "SAMVAD",
        "message": "SAMVAD Backend is running",
        "status": "success"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Backend connection successful"
    }


app.include_router(speech_router)
