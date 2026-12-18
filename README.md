# WebPage Insights

WebPage Insights is an AI-powered web assistant with a FastAPI backend, a React/Vite web interface, and a Plasmo browser extension. It provides webpage Q&A using retrieval-augmented generation, text and YouTube transcript summarization, and natural-language CSV analysis.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Axios
- **Browser Extension:** Plasmo, React 18, TypeScript, Tailwind CSS
- **Backend:** FastAPI, Uvicorn, LangChain, OpenAI (`gpt-3.5-turbo`), ChromaDB, PandasAI, spaCy, YouTube Transcript API, MongoDB (`pymongo`)

## Core Features

- **Webpage Q&A (`/webchat/query/`):** Loads a webpage URL, chunks and embeds content into ChromaDB, and answers questions with `ChatOpenAI`.
- **Text & YouTube Summarization (`/summarize/`):** Fetches YouTube video transcripts, generates extractive summaries with spaCy, and supports Q&A over provided text.
- **CSV Analysis & Charting (`/csv/`):** Accepts `.csv` file uploads and answers natural-language queries or saves generated charts using PandasAI (`SmartDataframe`).
- **Browser Extension & Auth:** Includes a Plasmo extension popup that reads the active browser tab URL and JWT/bcrypt authentication backed by MongoDB.

## Screenshots

| Webpage Q&A | CSV Analysis & Charting |
| --- | --- |
| ![Webpage Q&A](docs/screenshots/web-chat.jpg) | ![CSV Analysis and Charting](docs/screenshots/csv-analysis.jpg) |
| **YouTube Transcription** | **Browser Extension** |
| ![YouTube Transcription](docs/screenshots/video-transcribe.jpg) | ![Browser Extension](docs/screenshots/browser-extension.jpg) |

## Project Structure

```text
webpage-insights/
├── backend/
│   ├── main.py              # FastAPI app entry point and router registration
│   ├── server/              # MongoDB connection, models, and JWT auth routes
│   ├── webchat/             # Webpage RAG endpoint (LangChain + ChromaDB)
│   ├── summarize/           # Text summarization and YouTube transcript endpoints
│   ├── csvchat/             # CSV Q&A and chart generation endpoints (PandasAI)
│   ├── chatBot/             # Standalone Streamlit Gemini chat prototype
│   ├── Image_analysis/      # Standalone Streamlit Gemini vision prototype
│   └── Video_Summarize/     # Standalone Streamlit YouTube summary prototype
├── frontend/                # React + Vite web application
└── extension/               # Plasmo Chrome extension
```

## Quick Start

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Browser Extension

```bash
cd extension
npm install
npm run dev
```

## Credits

Built as a final year major project for the B. Tech in Computer Science and Technology at CUSAT, alongside [gokul-krishna-r](https://github.com/gokul-krishna-r), [adilmuhammedy](https://github.com/adilmuhammedy), and [AtharvJ007](https://github.com/AtharvJ007).

