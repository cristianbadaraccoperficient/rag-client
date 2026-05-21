# RAG Client

Terminal-style chat interface for interacting with a RAG (Retrieval-Augmented Generation) API.

## Features

- Interactive CLI/terminal aesthetic (dark theme, monospace font)
- Real-time Q&A with a RAG backend
- Displays answer sources with relevance scores
- Loading animations and error handling
- Auto-scroll to latest messages

## Prerequisites

- Node.js 18+
- RAG API running at `http://127.0.0.1:8000` with a `/query` endpoint

## Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. Vite proxies `/api/*` requests to the RAG backend to avoid CORS issues.

## RAG API Contract

**POST** `/query`

```json
{
  "question": "your question here"
}
```

**Response:**

```json
{
  "answer": "the answer",
  "sources": [
    { "title": "Document Title", "score": 0.95, "tags": "tag1, tag2" }
  ]
}
```

## Tech Stack

- React + TypeScript
- Vite
