
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.tts_service import prepare_speech

router = APIRouter(
    prefix="/api/speech",
    tags=["Speech"]
)


class SpeechRequest(BaseModel):
    text: str = Field(min_length=1, max_length=1000)
    language: str = "en-US"
    rate: float = Field(default=1.0, ge=0.5, le=2.0)


@router.post("/prepare")
def speak_text(request: SpeechRequest):

    try:
        result = prepare_speech(
            text=request.text,
            language=request.language,
            rate=request.rate
        )

        return {
            "success": True,
            "message": "Speech prepared successfully",
            "data": result
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
