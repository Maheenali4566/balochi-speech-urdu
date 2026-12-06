
import os
from dotenv import load_dotenv

load_dotenv(
    os.path.join(os.path.dirname(__file__), "..", ".env")
)

HF_TOKEN = os.getenv("HF_TOKEN")

if not HF_TOKEN:
    raise ValueError("HF_TOKEN is missing from backend/.env")
