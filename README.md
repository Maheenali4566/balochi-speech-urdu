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

This project uses a custom-collected Makrani Balochi speech dataset. The audio recordings were personally recorded by the project developer using [Lingua.Direct](https://lingua.direct/) and prepared for speech recognition and Balochi-to-Urdu translation experiments.

### Audio Data Collection

The audio data collection process involved:

1. Using Lingua.Direct as the recording platform.
2. Personally recording spoken Makrani Balochi speech samples.
3. Saving the recorded audio files in WAV format.
4. Uploading and organizing the recordings in the project's `dataset/audio/` directory.
5. Using the recordings for speech recognition experiments and model evaluation.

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

The reference preparation process involved:

1. Preparing Balochi reference transcripts corresponding to the recorded audio samples.
2. Using Google Translate as an aid in preparing Urdu translations.
3. Reviewing and verifying the Balochi transcripts and Urdu translations against the available audio and intended meanings.
4. Organizing the reviewed reference entries in `Audio_References.xlsx`.

These reference transcripts and Urdu translations are used to compare model-generated outputs and evaluate the performance of the speech recognition and translation components.

### Data Source and Licensing

- **Recording platform:** [Lingua.Direct](https://lingua.direct/)
- **Audio collection:** Personally recorded Makrani Balochi speech samples.
- **Translation assistance:** Google Translate.
- **Reference preparation:** Reviewed and verified reference entries.
- **Audio format:** WAV.

The audio recordings were created by the project developer. Google Translate was used as a translation aid during reference preparation; its use does not imply that the translations are officially certified.

Any third-party source material used for recording prompts should be checked for applicable usage permissions before redistribution.

## Model Selection and Evaluation

Before finalizing the application, multiple models were tested in two stages to identify suitable models for Makrani Balochi speech recognition and Balochi-to-Urdu translation.

### Stage 1: Balochi Speech Recognition Model Evaluation

A total of **10 speech recognition models** were evaluated using three Makrani Balochi audio samples.

The models were compared using:

- **Word Error Rate (WER):** Measures word-level transcription errors. Lower is better.
- **Character Error Rate (CER):** Measures character-level transcription errors. Lower is better.
- **Processing Time:** Measures the time required to process each audio sample.

The initial model comparison identified `umairjamali/balochi-whisper-small-v3` as the selected speech recognition model.

**Selected Model: Balochi Whisper Small V3**

| Evaluation Metric | Initial Model Comparison |
|---|---:|
| WER | 80.37% |
| CER | 53.67% |
| Average Processing Time | 18.35 seconds |

These initial comparison results supported selecting Balochi Whisper Small V3 for the speech recognition component.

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

**Note:** The initial translation model comparison used three samples per model. The results are an initial comparative evaluation rather than a comprehensive benchmark.

## Final Pipeline Evaluation

After selecting the Whisper and Qwen models, the complete speech-to-translation pipeline was evaluated using the three recorded Makrani Balochi audio samples and their corresponding reference transcripts and Urdu translations.

The final evaluation covered five areas:

1. Speech recognition accuracy.
2. Translation-only performance.
3. End-to-end translation performance.
4. Error propagation between the two stages.
5. Processing time.

### 1. Automatic Speech Recognition Evaluation

The `umairjamali/balochi-whisper-small-v3` model was evaluated by comparing its predicted Balochi transcripts against the Balochi reference transcripts in `Audio_References.xlsx`.

| Audio Sample | WER | CER |
|---|---:|---:|
| query_01.wav | 80.00% | 57.92% |
| query_02.wav | 96.43% | 72.22% |
| query_03.wav | 72.22% | 38.82% |
| **Average** | **82.88%** | **56.32%** |

The results indicate substantial transcription errors across the three samples. Query 03 had the lowest WER and CER, while query 02 had the highest error rates.

These are preliminary results based on a small evaluation dataset.

**Important:** These final ASR figures were calculated against the reference transcripts in the evaluation workbook. They are separate from the earlier model-selection comparison results reported above.

### 2. Translation-Only Evaluation

To evaluate Qwen independently of Whisper, the reference Balochi transcripts were provided directly to Qwen as input.

The generated Urdu translations were compared against the corresponding Urdu reference translations using BLEU and chrF.

| Audio Sample | BLEU | chrF | Processing Time |
|---|---:|---:|---:|
| query_01.wav | 2.08 | 25.50 | 28.91 sec |
| query_02.wav | 2.27 | 19.34 | 9.62 sec |
| query_03.wav | 2.28 | 18.19 | 9.01 sec |
| **Average** | **2.21** | **21.01** | **15.85 sec** |

The generated outputs showed that Qwen did not consistently produce natural Urdu translations. Some Balochi words were retained, and some outputs differed considerably from the reference meaning.

### 3. End-to-End Evaluation

The complete pipeline was evaluated by passing each audio sample through Whisper for Balochi transcription and then through Qwen for Urdu translation.

The final Urdu outputs were compared against the corresponding Urdu reference translations.

| Audio Sample | BLEU | chrF | Qwen Processing Time |
|---|---:|---:|---:|
| query_01.wav | 4.91 | 35.63 | 21.14 sec |
| query_02.wav | 2.38 | 23.20 | 6.48 sec |
| query_03.wav | 2.56 | 13.13 | 7.87 sec |
| **Average** | **3.28** | **23.99** | **11.83 sec** |

These results represent the translation quality of the complete audio-to-Urdu pipeline on the three evaluation samples.

### 4. Error Propagation Analysis

Translation-only and end-to-end results were compared to investigate how Whisper-generated transcripts affected downstream translation quality.

The score differences were calculated as:

**End-to-end score − Translation-only score**

| Audio Sample | BLEU Difference | chrF Difference |
|---|---:|---:|
| query_01.wav | +2.83 | +10.13 |
| query_02.wav | +0.11 | +3.86 |
| query_03.wav | +0.28 | -5.06 |
| **Average Difference** | **+1.07** | **+2.98** |

The results varied across samples:

- Query 01 showed improvements in both BLEU and chrF.
- Query 02 showed small improvements in both metrics.
- Query 03 showed a small BLEU improvement but a decrease in chrF.

Although the average end-to-end scores were higher than the translation-only scores, this does not establish that Whisper transcription errors improve translation. The differences reflect the behavior of the models on this particular small dataset.

### 5. Processing Time Evaluation

Processing time was measured separately for Whisper speech recognition and Qwen translation.

Total pipeline time was calculated by adding the two model inference times.

| Audio Sample | Whisper Time | Qwen Time | Total Pipeline Time |
|---|---:|---:|---:|
| query_01.wav | 27.44 sec | 21.14 sec | 48.58 sec |
| query_02.wav | 13.50 sec | 6.48 sec | 19.98 sec |
| query_03.wav | 14.11 sec | 7.87 sec | 21.98 sec |
| **Average** | **18.35 sec** | **11.83 sec** | **30.18 sec** |

The average model inference time for processing one audio sample through the complete pipeline was approximately **30.18 seconds**.

*Note: Total pipeline time is calculated from separately measured Whisper and Qwen inference times. It does not include additional frontend, backend, network, or file-handling overhead.*

### 6. Evaluation Summary

| Evaluation Stage | Metric | Average Result |
|---|---|---:|
| Speech Recognition | WER | 82.88% |
| Speech Recognition | CER | 56.32% |
| Translation Only | BLEU | 2.21 |
| Translation Only | chrF | 21.01 |
| End-to-End Pipeline | BLEU | 3.28 |
| End-to-End Pipeline | chrF | 23.99 |
| Error Propagation | BLEU Difference | +1.07 |
| Error Propagation | chrF Difference | +2.98 |
| Complete Pipeline | Average Processing Time | 30.18 sec |

### 7. Evaluation Limitations

The current evaluation is preliminary and is based on only three Makrani Balochi audio samples.

The following limitations should be considered:

- The small evaluation dataset does not represent all Makrani Balochi speakers, accents, or speaking conditions.
- High WER and CER indicate that speech recognition needs further improvement.
- Low BLEU and chrF scores indicate that translation quality requires further development.
- Urdu reference translations were prepared with Google Translate assistance and subsequently reviewed.
- Automatic evaluation metrics do not fully capture meaning, fluency, or linguistic correctness.
- Larger datasets and native-speaker validation are needed for a more reliable assessment.

Further improvements may include expanding the audio dataset, adapting the speech recognition model, refining translation prompts, and evaluating outputs with native Makrani Balochi and Urdu speakers.

## Evaluation Files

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
│   ├── requirements.txt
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
- Verify dataset redistribution permissions before making third-party source material publicly available.

## Future Improvements

- Improve transcription accuracy across Balochi dialects.
- Expand the supported audio formats.
- Improve translation quality and contextual understanding.
- Deploy the application for public access.
- Add additional language support.
- Expand the evaluation dataset with more audio samples and reference translations.
- Conduct more extensive end-to-end evaluation of the complete speech-to-translation pipeline.
- Improve translation fluency through additional prompt engineering and model adaptation.
- Conduct evaluation with native speakers to assess linguistic correctness and meaning preservation.

## Author

**Developed as an AI-based project for Makrani Balochi Speech Recognition and Urdu Translation.**

**GitHub Repository:** https://github.com/Maheenali4566/balochi-speech-urdu

---

⭐ If you find this project interesting, feel free to explore the repository!
