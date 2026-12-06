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

**Selected Model:** `umairjamali/balochi-whisper-small-v3`

- Based on OpenAI Whisper Small.
- Fine-tuned for Balochi speech.
- Used to recognize spoken Balochi and generate text transcripts.

**Hugging Face:** https://huggingface.co/umairjamali/balochi-whisper-small-v3

### 2. Urdu Translation

**Selected Model:** `Qwen/Qwen2.5-14B-Instruct`

- Instruction-tuned large language model.
- Used to translate the recognized Balochi transcript into Urdu.
- Generates the Urdu translation from the speech recognition output.

**Hugging Face:** https://huggingface.co/Qwen/Qwen2.5-14B-Instruct

## Dataset Collection and Preparation

The project uses Makrani Balochi language material sourced from [Lingua.Direct](https://lingua.direct/) for preparing speech and translation evaluation samples.

### Audio Data Preparation

The data preparation process involved:

1. Finding relevant Makrani Balochi language material from Lingua.Direct.
2. Preparing the selected Balochi speech content for recording.
3. Recording the speech samples and saving them in WAV format.
4. Organizing the audio samples for speech recognition experiments.

### Dataset Organization

The prepared WAV recordings are organized in the `dataset/audio/` directory.

The dataset currently includes the following evaluation samples:

- `query_01.wav`
- `query_02.wav`
- `query_03.wav`

### Reference Transcripts and Urdu Translations

The reference workbook `Audio_References.xlsx` is stored in the `evaluation/` directory.

It contains the following information:

| Column | Description |
|---|---|
| Audio | Corresponding WAV audio filename |
| Dialect | Makrani Balochi |
| Balochi Reference | Reference Balochi transcript |
| Urdu Reference | Corresponding Urdu translation |

The Balochi reference transcripts and Urdu translations are used as reference text when evaluating the speech recognition and translation outputs.

**Data source:** [Lingua.Direct](https://lingua.direct/)

**Data preparation:** Speech recordings and reference translations were prepared for this project.

Dataset permissions and the applicable license for the source material should be verified and documented before redistribution.

## Model Selection and Evaluation

Before finalizing the application, multiple models were tested in two stages to identify suitable models for Makrani Balochi speech recognition and Balochi-to-Urdu translation.

### Stage 1: Balochi Speech Recognition Model Evaluation

A total of **10 speech recognition models** were evaluated using three Makrani Balochi audio samples.

The models were compared using:

- **Word Error Rate (WER):** Measures word-level transcription errors. Lower is better.
- **Character Error Rate (CER):** Measures character-level transcription errors. Lower is better.
- **Processing Time:** Measures the time required to process each audio sample.

The evaluation results showed that `umairjamali/balochi-whisper-small-v3` achieved the lowest average WER and CER among the evaluated models.

**Selected Model: Balochi Whisper Small V3**

| Evaluation Metric | Average Result |
|---|---:|
| WER | 80.37% |
| CER | 53.67% |
| Average Processing Time | 18.35 seconds |

These results supported selecting Balochi Whisper Small V3 for the speech recognition component.

### Stage 2: Balochi-to-Urdu Translation Model Evaluation

After generating Balochi transcripts, **10 translation models** were tested to identify a suitable model for translating Makrani Balochi text into Urdu.

The evaluation considered:

- BLEU score.
- chrF score.
- Processing time.
- Generated Urdu output and its language quality.
- Manual inspection for translation accuracy, meaning, and language consistency.

Several models produced outputs that remained mostly in Balochi, contained mixed-language text, or generated inaccurate translations.

### Why MADLAD-400 3B Was Not Selected

MADLAD-400 3B was also evaluated during the translation model comparison. Although it achieved slightly higher automatic BLEU and chrF scores than Qwen 2.5 14B in this evaluation, its generated outputs were unsuitable for the intended Balochi-to-Urdu translation task.

During manual inspection, the model generated text in Chinese and Arabic script rather than producing the required Urdu translations. Therefore, it was not selected for the final application.

This demonstrated why automatic evaluation scores alone were not sufficient for selecting the final translation model. The actual generated language and translation quality also needed to be considered.

### Selected Translation Model: Qwen 2.5 14B Instruct

Qwen 2.5 14B was selected for the final application based on the model comparison and manual evaluation of generated outputs. It was used as the translation component in the final pipeline.

**Note:** The translation evaluation used three samples per model. The results are an initial comparative evaluation rather than a comprehensive benchmark.

### Evaluation Files

The detailed evaluation workbooks are available in the repository:

- [Balochi Speech Recognition Evaluation](evaluation/sheet_1_model_evaluation.xlsx)
- [Balochi-to-Urdu Translation Evaluation](evaluation/sheet_2_model_evaluation.xlsx)
- [Audio References and Ground-Truth Translations](evaluation/Audio_References.xlsx)

These workbooks provide model comparisons, reference text, generated outputs, and evaluation information.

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
├── dataset/
│   └── audio/
│       ├── query_01.wav
│       ├── query_02.wav
│       └── query_03.wav
│
├── notebooks/
│   ├── balochi-whisper-small-v3-qwen14b.ipynb
│   └── balochi-urdu-ai.ipynb
│
├── evaluation/
│   ├── sheet_1_model_evaluation.xlsx
│   ├── sheet_2_model_evaluation.xlsx
│   └── Audio_References.xlsx
│
└── README.md
```

## Kaggle Notebooks

The Kaggle notebooks contain the model experimentation, evaluation, inference, and processing workflows.

### 1. Final Model Inference Notebook

**[Open Kaggle Notebook – Balochi Whisper Small V3 + Qwen 14B](https://www.kaggle.com/code/mahiali4566/balochi-whisper-small-v3-qwen14b)**

This notebook demonstrates the final model pipeline using:

- `umairjamali/balochi-whisper-small-v3` for Balochi speech recognition.
- `Qwen/Qwen2.5-14B-Instruct` for Balochi-to-Urdu translation.
- Kaggle environment for model execution.
- ngrok tunneling to connect the Kaggle inference service with the FastAPI backend.

### 2. Experimental Notebook

**[Open Kaggle Notebook – Balochi Urdu AI](https://www.kaggle.com/code/mahiali4566/balochi-urdu-ai/edit/run/378243506)**

This notebook contains the earlier experimental work associated with the project.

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

Replace the placeholder with your Hugging Face access token if required by your backend configuration.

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
- Verify dataset redistribution permissions before making source recordings publicly available.

## Future Improvements

- Improve transcription accuracy across Balochi dialects.
- Expand the supported audio formats.
- Improve translation quality and contextual understanding.
- Deploy the application for public access.
- Add additional language support.
- Expand the evaluation dataset with more audio samples and reference translations.

## Author

**Developed as an AI-based project for Makrani Balochi Speech Recognition and Urdu Translation.**

**GitHub Repository:** https://github.com/Maheenali4566/balochi-speech-urdu

---

⭐ If you find this project interesting, feel free to explore the repository!