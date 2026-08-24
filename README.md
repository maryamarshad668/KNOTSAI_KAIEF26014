# Knots AI — Intelligent Knowledge Assistant

A production-ready Retrieval-Augmented Generation (RAG) platform that lets users upload PDF and TXT documents and chat with them using semantic search and streaming LLM responses.

Built as the Day 14–20 Capstone for the AI Engineering Foundations course.

## Live Demo

- **Deployed App:** [add Vercel URL here]
- **Demo Video:** [add video link here]
- **Repository:** `KNOTSAI_BSCS24052`

## Features

- Email/password authentication with secure, hashed credentials and JWT sessions
- Multi-file PDF/TXT upload with automatic text extraction
- Recursive character chunking for optimal retrieval granularity
- Vector embeddings via OpenAI `text-embedding-3-small`, stored in AstraDB
- Semantic similarity search with per-user, per-document isolation
- Streaming chat responses from GPT-4o with source citations
- Markdown rendering with syntax-highlighted code blocks
- Responsive, dark-mode dashboard and chat UI
- Loading skeletons and graceful error handling throughout

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React, TypeScript, Tailwind CSS |
| Auth | NextAuth.js (Credentials Provider, JWT sessions) |
| AI | OpenAI (embeddings + GPT-4o), LangChain.js text splitter |
| Vector DB | AstraDB (DataStax) |
| Deployment | Vercel |

## Architecture

```
Upload → Parse (pdf-parse) → Chunk (RecursiveCharacterTextSplitter)
       → Embed (OpenAI) → Store (AstraDB vector collection)

Chat → Embed query → Vector similarity search (AstraDB)
     → Inject context into system prompt → Stream response (GPT-4o)
```

Three AstraDB collections are used:

- `users` — hashed credentials and profile data
- `documents` — per-user document metadata
- `chunks` — text chunks with `$vector` embeddings, scoped by `userId` and `documentId`

## Getting Started

### Prerequisites

- Node.js 18+
- An AstraDB database with a vector-enabled keyspace
- An OpenAI API key

### Installation

```bash
git clone https://github.com/<your-username>/KNOTSAI_BSCS24052.git
cd KNOTSAI_BSCS24052
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```
ASTRA_DB_APPLICATION_TOKEN=
ASTRA_DB_API_ENDPOINT=
ASTRA_DB_NAMESPACE=default_keyspace
OPENAI_API_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

Generate a NextAuth secret with `openssl rand -base64 32`.

### Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Deployment (Vercel)

1. Push this repository to GitHub
2. Import it into Vercel
3. Add all environment variables from `.env.example` in Project Settings
4. Deploy

## Project Structure

```
app/
  page.tsx                    Landing page
  (auth)/login, register      Auth pages
  dashboard/                  Document management dashboard
  chat/[documentId]/          Chat interface
  api/
    auth/[...nextauth]        NextAuth handler
    auth/register             User registration
    upload                    Document ingestion pipeline
    chat                      RAG query + streaming
    documents                 List user documents
components/                   Reusable UI components
lib/                          AstraDB, OpenAI, chunking, parsing, auth helpers
types/                        Shared TypeScript interfaces
```

## Author

Maryam — BS Computer Science (AI Engineering), Information Technology University, Lahore
Roll No: BSCS24052
