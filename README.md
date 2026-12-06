# Makrani Balochi Speech Recognition & Urdu Translation

An AI-powered web application that converts spoken **Makrani Balochi audio into text** and translates the recognized Balochi transcript into **Urdu**.

The application combines a fine-tuned Whisper speech recognition model with a Qwen instruction-tuned language model, providing a simple interface for uploading audio and viewing the transcription and Urdu translation.

## Demo Video

🎥 **[Watch Project Demonstration](https://drive.google.com/file/d/1kGrz2MQ6Wq4bMbjJu_zYCdMrc5rgXkjc/view?usp=sharing)**

## Project Overview

This project aims to make Makrani Balochi speech more accessible through automatic speech recognition and machine translation.

Users can upload an audio file through the web interface. The system processes the audio, generates its Balochi transcription, and translates the recognized text into Urdu.

### Key Features

- Upload Balochi audio files.
- Automatic speech recognition.
- Makrani Balochi transcription.
- Automatic Balochi-to-Urdu translation.
- AI-powered processing using Hugging Face models.
- React-based interactive user interface.
- FastAPI backend for handling audio requests.
- Kaggle-based model inference connected through an ngrok tunnel.

## AI Models Used

### 1. Balochi Speech Recognition

**Model:** `umairjamali/balochi-whisper-small-v3`

- Based on OpenAI Whisper Small.
- Fine-tuned for Balochi speech.
- Used to recognize spoken Balochi and generate text transcripts.

**Hugging Face:** https://huggingface.co/umairjamali/balochi-whisper-small-v3

### 2. Urdu Translation

**Model:** `Qwen/Qwen2.5-14B-Instruct`

- Instruction-tuned large language model.
- Used to translate the recognized Balochi transcript into Urdu.
- Generates the Urdu translation from the speech recognition output.

**Hugging Face:** https://huggingface.co/Qwen/Qwen2.5-14B-Instruct

## System Workflow

1. User uploads a Balochi audio file through the React frontend.
2. The frontend sends the audio request to the FastAPI backend.
3. The backend communicates with the Kaggle inference environment through an ngrok tunnel.
4. The Whisper Small V3 model processes the audio and generates a Balochi transcript.
5. The transcript is passed to Qwen2.5-14B-Instruct.
6. Qwen generates the Urdu translation.
7. The backend returns the results to the frontend.
8. The user views the Balochi transcription and Urdu translation.

## Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js |
| Development Server | Vite |
| Styling | CSS |
| Backend | Python, FastAPI |
| API Communication | REST API |
| Speech Recognition | Whisper Small V3 |
| Urdu Translation | Qwen2.5-14B-Instruct |
| Model Hosting / Inference | Kaggle |
| Tunneling | ngrok |
| Model Source | Hugging Face |

## Project Structure

```text
balochi-speech-urdu-AI/
│
├── backend/
│   ├── app/
│   │   ├── config.py
│   │   ├── main.py
│   │   └── routes/
│   │       └── audio.py
│   │
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── notebooks/
│   └── balochi-whisper-small-v3-qwen14b.ipynb
│
└── README.md
```

## Kaggle Notebook

The Kaggle notebook contains the model inference and processing workflow for this project.

**[Open Kaggle Notebook – Balochi Whisper Small V3 + Qwen 14B](https://www.kaggle.com/code/mahiali4566/balochi-whisper-small-v3-qwen14b)**

The notebook demonstrates the integration of:

- `umairjamali/balochi-whisper-small-v3` for Balochi speech recognition.
- `Qwen/Qwen2.5-14B-Instruct` for Balochi-to-Urdu translation.
- Kaggle API and notebook environment for model execution.
- ngrok tunneling to connect the Kaggle inference service with the FastAPI backend.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Python 3.10 or later
- Node.js and npm
- Git
- A Kaggle account
- An ngrok account

### 1. Clone the Repository

```bash
git clone https://github.com/Maheenali4566/balochi-speech-urdu.git
```

Navigate to the project directory:

```bash
cd balochi-speech-urdu
```

### 2. Backend Setup

Open a terminal in the project root.

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Navigate to the backend:

```bash
cd backend
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
HF_TOKEN=your_huggingface_token
```

Replace the placeholder with your Hugging Face access token.

Start the FastAPI backend from the backend directory:

```bash
uvicorn app.main:app --reload
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Kaggle API and ngrok Setup

The AI inference environment uses Kaggle and an ngrok tunnel to connect model processing with the backend.

General setup:

1. Open your Kaggle notebook.
2. Configure the required Kaggle API credentials and secrets.
3. Load the Balochi Whisper Small V3 and Qwen2.5-14B-Instruct models.
4. Start the inference service in the Kaggle environment.
5. Expose the service using ngrok.
6. Copy the generated ngrok public URL.
7. Configure the backend to communicate with the active ngrok endpoint.

**Important:** Keep Kaggle credentials, Hugging Face tokens, and ngrok authentication tokens private. Never commit secrets to GitHub.

The Kaggle notebook and ngrok tunnel must be running for requests that depend on this remote inference environment.

### 4. Frontend Setup

Open a second terminal in the project root.

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

## Running the Complete Application

Run the required services separately:

| Service | Command |
|---|---|
| Kaggle inference | Start your Kaggle notebook and ngrok tunnel |
| Backend | `uvicorn app.main:app --reload` |
| Frontend | `npm run dev` |

Make sure the backend is configured with the current ngrok endpoint before testing audio uploads.

## Supported Audio Formats

The application is designed to process audio uploads such as WAV and MP3, subject to the backend's supported formats.

## Security Notes

- Never upload `.env` files.
- Never expose API keys or authentication tokens.
- Keep Kaggle and ngrok credentials private.
- Do not commit virtual environments, model weights, or other large generated files.

## Future Improvements

- Improve transcription accuracy across Balochi dialects.
- Expand the supported audio formats.
- Improve translation quality and contextual understanding.
- Deploy the application for public access.
- Add additional language support.

## Author

**Developed as an AI-based project for Makrani Balochi Speech Recognition and Urdu Translation.**

**GitHub Repository:** https://github.com/Maheenali4566/balochi-speech-urdu

---

⭐ If you find this project interesting, feel free to explore the repository!