
from fastapi import APIRouter, UploadFile, File, HTTPException

router = APIRouter(
    prefix="/api",
    tags=["Audio Translation"]
)

@router.post("/translate")
async def translate_audio(audio: UploadFile = File(...)):

    if not audio.filename:
        raise HTTPException(
            status_code=400,
            detail="No audio file selected"
        )

    allowed_extensions = (
        ".wav", ".mp3", ".m4a", ".aac", ".webm"
    )

    if not audio.filename.lower().endswith(allowed_extensions):
        raise HTTPException(
            status_code=400,
            detail="Unsupported audio format"
        )

    audio_data = await audio.read()

    if not audio_data:
        raise HTTPException(
            status_code=400,
            detail="Uploaded audio file is empty"
        )

    return {
        "filename": audio.filename,
        "message": "Audio uploaded successfully!",
        "file_size": len(audio_data),
        "status": "success"
    }
