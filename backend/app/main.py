
import os
import httpx

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

INFERENCE_API_URL = os.getenv("INFERENCE_API_URL")

app = FastAPI(title="Balochi Speech to Urdu API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "status": "online",
        "message": "Local Balochi Speech-to-Urdu backend is running"
    }


@app.post("/api/translate")
async def translate_audio(audio: UploadFile = File(...)):

    if not INFERENCE_API_URL:
        raise HTTPException(
            status_code=500,
            detail="INFERENCE_API_URL is missing from .env"
        )

    try:
        audio_content = await audio.read()

        if not audio_content:
            raise HTTPException(
                status_code=400,
                detail="Uploaded audio file is empty"
            )

        files = {
            "audio": (
                audio.filename or "audio.wav",
                audio_content,
                audio.content_type or "application/octet-stream"
            )
        }

        async with httpx.AsyncClient(timeout=600.0) as client:

            response = await client.post(
                f"{INFERENCE_API_URL.rstrip('/')}/translate",
                files=files
            )

            response.raise_for_status()

            return response.json()

    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Kaggle inference API error: {e.response.text}"
        )

    except httpx.RequestError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Could not connect to Kaggle API: {str(e)}"
        )

    except Exception as e:
        if isinstance(e, HTTPException):
            raise e

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
