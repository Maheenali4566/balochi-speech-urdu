
import { useEffect, useRef, useState } from 'react'
import {
  AudioLines,
  Languages,
  Upload,
  FileAudio,
  Mic,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  FileText,
  X,
  Headphones,
  Play
} from 'lucide-react'

import { uploadAudio } from './services/api'
import './App.css'

function App() {
  const [audio, setAudio] = useState(null)
  const [audioPreviewUrl, setAudioPreviewUrl] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState(null)
  const [error, setError] = useState('')

  const fileInputRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const mediaStreamRef = useRef(null)

  // Generate a browser preview URL whenever audio changes
  useEffect(() => {
    if (!audio) {
      setAudioPreviewUrl(null)
      return
    }

    const previewUrl = URL.createObjectURL(audio)
    setAudioPreviewUrl(previewUrl)

    return () => {
      URL.revokeObjectURL(previewUrl)
    }
  }, [audio])

  // Clean up microphone when component is removed
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current?.state === 'recording') {
        mediaRecorderRef.current.stop()
      }

      mediaStreamRef.current?.getTracks().forEach(track => track.stop())
    }
  }, [])

  // Handle uploaded or recorded audio
  const handleFile = (file) => {
    if (!file) return

    const validExtension = /\.(wav|mp3|m4a|aac|webm|ogg)$/i.test(file.name)

    if (!validExtension) {
      setError('Please upload a WAV, MP3, M4A, AAC, WEBM or OGG audio file.')
      return
    }

    setAudio(file)
    setUploadResult(null)
    setError('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Start microphone recording
  const startRecording = async () => {
    try {
      setError('')
      setUploadResult(null)

      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        throw new Error(
          'Your browser does not support microphone recording. Please use an updated Chrome or Edge browser.'
        )
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      })

      mediaStreamRef.current = stream
      audioChunksRef.current = []

      const mimeTypes = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/ogg;codecs=opus'
      ]

      const supportedMimeType = mimeTypes.find(type =>
        MediaRecorder.isTypeSupported(type)
      )

      const recorder = supportedMimeType
        ? new MediaRecorder(stream, { mimeType: supportedMimeType })
        : new MediaRecorder(stream)

      mediaRecorderRef.current = recorder

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || 'audio/webm'

        const audioBlob = new Blob(audioChunksRef.current, {
          type: mimeType
        })

        const extension = mimeType.includes('ogg') ? 'ogg' : 'webm'

        const recordedFile = new File(
          [audioBlob],
          `balochi-recording-${Date.now()}.${extension}`,
          { type: mimeType }
        )

        if (audioBlob.size > 0) {
          setAudio(recordedFile)
          setUploadResult(null)
          setError('')
        } else {
          setError('No audio was recorded. Please try again.')
        }

        audioChunksRef.current = []

        stream.getTracks().forEach(track => track.stop())
        mediaStreamRef.current = null
        mediaRecorderRef.current = null

        setIsRecording(false)
      }

      recorder.onerror = () => {
        setError('Recording failed. Please check your microphone and try again.')
        setIsRecording(false)
      }

      recorder.start()
      setIsRecording(true)

    } catch (err) {
      console.error('Recording error:', err)

      setIsRecording(false)

      mediaStreamRef.current?.getTracks().forEach(track => track.stop())
      mediaStreamRef.current = null

      setError(
        err.name === 'NotAllowedError'
          ? 'Microphone permission denied. Please allow microphone access in your browser.'
          : err.message || 'Unable to start microphone recording.'
      )
    }
  }

  // Stop microphone recording
  const stopRecording = () => {
    const recorder = mediaRecorderRef.current

    if (recorder && recorder.state === 'recording') {
      recorder.stop()
    }
  }

  // Start or stop recording
  const handleRecording = () => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)

    if (!isUploading && !isRecording) {
      handleFile(event.dataTransfer.files[0])
    }
  }

  // Remove selected audio
  const removeAudio = () => {
    setAudio(null)
    setUploadResult(null)
    setError('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Send audio to FastAPI and AI models
  const handleTranslate = async () => {
    if (!audio || isUploading || isRecording) return

    setIsUploading(true)
    setError('')
    setUploadResult(null)

    try {
      const result = await uploadAudio(audio)

      if (!result.success) {
        throw new Error('AI processing was unsuccessful.')
      }

      setUploadResult(result)

      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }, 100)

    } catch (err) {
      console.error('Translation error:', err)

      setError(
        err.response?.data?.detail ||
        err.message ||
        'Unable to process audio. Please check your backend server.'
      )
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="app">

      {/* Navigation */}

      <header className="navbar">
        <div className="nav-container">

          <a href="#" className="brand">
            <div className="brand-icon">
              <AudioLines size={25} />
            </div>

            <div className="brand-text">
              <span>BALOCHI</span>
              <strong>VOICE AI</strong>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#home" className="active">Home</a>
            <a href="#translator">Translator</a>
            <a href="#about">About</a>
          </nav>

          <a href="#translator" className="nav-button">
            Get Started <ArrowRight size={16} />
          </a>

        </div>
      </header>

      <main>

        {/* Hero Section */}

        <section className="hero-section" id="home">

          <div className="hero-content">

            <div className="hero-badge">
              <Sparkles size={15} />
              AI-POWERED LANGUAGE TECHNOLOGY
            </div>

            <h1>
              Your Voice,
              <span> Your Language.</span>
            </h1>

            <p className="hero-description">
              Experience the power of artificial intelligence.
              Transform your Makrani Balochi speech into accurate
              text and meaningful Urdu translations.
            </p>

            <div className="hero-actions">
              <a href="#translator" className="primary-button">
                Start Translating <ArrowRight size={18} />
              </a>

              <a href="#about" className="secondary-button">
                Learn More
              </a>
            </div>

            <div className="hero-features">
              <div>
                <ShieldCheck size={17} />
                Open-source AI
              </div>

              <div>
                <Languages size={17} />
                Balochi to Urdu
              </div>
            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-card">

              <div className="visual-top">
                <div className="visual-icon">
                  <AudioLines size={25} />
                </div>

                <span className="live-label">
                  SPEECH TECHNOLOGY
                </span>
              </div>

              <div className="sound-wave">
                {Array.from({ length: 35 }, (_, index) => (
                  <span
                    key={index}
                    style={{
                      height: `${15 + Math.abs(Math.sin(index * 0.7)) * 65}px`
                    }}
                  />
                ))}
              </div>

              <div className="visual-bottom">
                <span>Makrani Balochi</span>
                <span>Audio → Text → Urdu</span>
              </div>

            </div>

            <div className="floating-card">
              <div className="floating-icon">
                <Languages size={20} />
              </div>

              <div>
                <strong>Two AI Models</strong>
                <span>One seamless experience</span>
              </div>
            </div>

          </div>

        </section>

        {/* Translator Section */}

        <section className="translator-section" id="translator">

          <div className="section-heading">
            <span className="section-label">THE TRANSLATOR</span>

            <h2>Let Your Voice Be Understood.</h2>

            <p>
              Upload or record your Makrani Balochi audio
              and receive its transcription and Urdu translation.
            </p>
          </div>

          <div className="translator-card">

            <div className="translator-card-header">
              <div>
                <span className="section-label">AUDIO WORKSPACE</span>
                <h3>Upload Your Audio</h3>
              </div>

              <span className="language-tag">
                <span className="status-dot" />
                Makrani Balochi
              </span>
            </div>

            <div
              className={`upload-area ${isDragging ? 'dragging' : ''}`}
              onDragOver={(event) => {
                event.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => {
                if (!isUploading && !isRecording) {
                  fileInputRef.current?.click()
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()

                  if (!isUploading && !isRecording) {
                    fileInputRef.current?.click()
                  }
                }
              }}
            >

              <input
                ref={fileInputRef}
                type="file"
                accept=".wav,.mp3,.m4a,.aac,.webm,.ogg,audio/*"
                hidden
                disabled={isUploading || isRecording}
                onChange={(event) => handleFile(event.target.files[0])}
              />

              {audio ? (
                <div className="selected-file">
                  <div className="file-icon">
                    <FileAudio size={28} />
                  </div>

                  <div className="file-details">
                    <strong>{audio.name}</strong>
                    <span>
                      {(audio.size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </div>

                  <button
                    className="remove-file"
                    onClick={(event) => {
                      event.stopPropagation()
                      removeAudio()
                    }}
                    aria-label="Remove audio"
                    disabled={isUploading || isRecording}
                    type="button"
                  >
                    <X size={19} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="upload-icon">
                    <Upload size={30} />
                  </div>

                  <h4>Drop your audio file here</h4>

                  <p>
                    or <span>browse files</span> from your computer
                  </p>

                  <div className="file-formats">
                    WAV <span>•</span> MP3 <span>•</span> M4A <span>•</span> AAC
                  </div>
                </>
              )}

            </div>

            {/* Audio Preview Player */}

            {audio && audioPreviewUrl && (
              <div className="audio-preview">
                <div className="audio-preview-heading">
                  <div className="audio-preview-icon">
                    <Play size={17} />
                  </div>

                  <div>
                    <strong>Audio Preview</strong>
                    <span>Listen before transcription</span>
                  </div>
                </div>

                <audio
                  className="audio-player"
                  controls
                  preload="metadata"
                  src={audioPreviewUrl}
                >
                  Your browser does not support audio playback.
                </audio>
              </div>
            )}

            <div className="upload-divider">
              <span />
              OR
              <span />
            </div>

            {/* Microphone Recording */}

            <button
              className={`record-button ${isRecording ? 'recording' : ''}`}
              onClick={handleRecording}
              disabled={isUploading}
              type="button"
            >
              <Mic size={19} />
              {isRecording ? 'Stop Recording' : 'Record Audio'}
            </button>

            <p className="record-note">
              {isRecording
                ? 'Recording your voice... Speak in Makrani Balochi and click Stop Recording when finished.'
                : audio
                  ? 'Your audio is ready. Listen to the preview or process the selected audio.'
                  : 'Prefer speaking? Record your voice directly using your microphone.'}
            </p>

            <button
              className="translate-button"
              disabled={!audio || isUploading || isRecording}
              onClick={handleTranslate}
              type="button"
            >
              <Sparkles size={18} />
              {isUploading ? 'Processing with AI...' : 'Transcribe & Translate'}
              <ArrowRight size={18} />
            </button>

            {isUploading && (
              <p className="record-note">
                Please wait while Whisper transcribes your audio
                and Qwen generates the Urdu translation.
              </p>
            )}

            {uploadResult && (
              <div className="upload-success">
                <ShieldCheck size={19} />

                <div>
                  <strong>AI processing completed successfully!</strong>
                  <p>
                    Your Balochi transcription and Urdu translation
                    are ready below.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <p className="upload-error" role="alert">
                {error}
              </p>
            )}

            <p className="privacy-note">
              <ShieldCheck size={15} />
              Your audio is uploaded to the connected backend.
            </p>

          </div>

        </section>

        {/* AI Results */}

        <section className="results-section" id="results">

          <div className="section-heading">
            <span className="section-label">YOUR RESULTS</span>

            <h2>Two Outputs. One Simple Process.</h2>

            <p>
              Your audio produces a Balochi transcript
              and its Urdu translation.
            </p>
          </div>

          <div className="results-grid">

            <div className="result-card">

              <div className="result-card-header">
                <div className="result-icon balochi-icon">
                  <AudioLines size={22} />
                </div>

                <div>
                  <h3>Balochi Transcript</h3>
                  <span>OUTPUT A · SPEECH RECOGNITION</span>
                </div>
              </div>

              <div className="result-placeholder" dir="rtl">
                {uploadResult?.transcription ||
                  'آپ کی بلوچی ٹرانسکرپشن یہاں ظاہر ہوگی۔'}
              </div>

              <div className="model-info">
                <FileText size={15} />
                Balochi Whisper Small V3
              </div>

            </div>

            <div className="result-card">

              <div className="result-card-header">
                <div className="result-icon urdu-icon">
                  <Languages size={22} />
                </div>

                <div>
                  <h3>Urdu Translation</h3>
                  <span>OUTPUT B · LANGUAGE TRANSLATION</span>
                </div>
              </div>

              <div className="result-placeholder" dir="rtl">
                {uploadResult?.urdu_translation ||
                  'آپ کا اردو ترجمہ یہاں ظاہر ہوگا۔'}
              </div>

              <div className="model-info">
                <FileText size={15} />
                Qwen 2.5 14B Instruct
              </div>

            </div>

          </div>

        </section>

        {/* About Section */}

        <section className="about-section" id="about">

          <div className="about-content">
            <span className="section-label">ABOUT THE PROJECT</span>

            <h2>
              Connecting Languages
              <span> Through Technology.</span>
            </h2>

            <p>
              Balochi Voice AI is designed to make Makrani Balochi
              speech more accessible through open-source artificial
              intelligence. It combines speech recognition and
              machine translation in one integrated system.
            </p>
          </div>

          <div className="about-models">

            <div className="about-model">
              <div className="about-model-icon">
                <Headphones size={23} />
              </div>

              <div>
                <strong>Balochi Whisper Small V3</strong>
                <span>Speech-to-text recognition</span>
              </div>
            </div>

            <div className="about-model">
              <div className="about-model-icon">
                <Languages size={23} />
              </div>

              <div>
                <strong>Qwen 2.5 14B Instruct</strong>
                <span>Balochi-to-Urdu translation</span>
              </div>
            </div>

          </div>

        </section>

      </main>

      {/* Footer */}

      <footer className="footer">
        <div className="footer-content">

          <a href="#" className="brand footer-brand">
            <div className="brand-icon">
              <AudioLines size={23} />
            </div>

            <div className="brand-text">
              <span>BALOCHI</span>
              <strong>VOICE AI</strong>
            </div>
          </a>

          <p>
            Preserving language. Connecting people.
          </p>

          <span className="copyright">
            © 2026 Balochi Voice AI. All rights reserved.
          </span>

        </div>
      </footer>

    </div>
  )
}

export default App
