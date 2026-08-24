# Knots AI — Intelligent Knowledge Assistant

A production RAG  platform that lets users upload PDF and TXT documents and chat with them using semantic search and streaming LLM responses.

Built as the Day 14–20 Capstone for the AI Engineering Foundations course.

## Live Demo

- **Deployed App:** [https://knotsai-kaief-26014.vercel.app]
- **Demo Video:** [https://drive.google.com/drive/folders/1_CcyX7WW63_fKR1ezkfiolmkirsQa5Pz?usp=sharing]
- **Repository:** `https://github.com/maryamarshad668/KNOTSAI_KAIEF26014`

## Features

- Email/password authentication with hashed credentials and JWT sessions (NextAuth)
- Multi-file PDF/TXT upload with automatic text extraction
- Custom recursive character chunking (paragraph → line → sentence → word) for optimal retrieval granularity
- Vector embeddings via Google Gemini, stored in AstraDB
- Semantic similarity search with per-user, per-document isolation
- Streaming chat responses from Gemini  with source citations
- Markdown rendering with syntax-highlighted code blocks
- Responsive, dark-mode dashboard and chat UI
- Loading skeletons and graceful error handling throughout

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React, TypeScript, Tailwind CSS |
| Auth | NextAuth.js (Credentials Provider, JWT sessions) |
| AI | Google Gemini (embeddings + chat), custom recursive text splitter |
| Vector DB | AstraDB (DataStax) |
| Deployment | Vercel |

## Architecture

```
Upload → Parse (pdf-parse) → Chunk (custom recursive splitter)
       → Embed (Gemini) → Store (AstraDB vector collection)

Chat → Embed query → Vector similarity search (AstraDB)
     → Inject context into system prompt → Stream response (Gemini)
```

Three AstraDB collections are used:

- `users` — hashed credentials and profile data
- `documents` — per-user document metadata
- `chunks` — text chunks with `$vector` embeddings, scoped by `userId` and `documentId`

### Why a custom text splitter instead of LangChain.js

The course tutorial uses LangChain's `RecursiveCharacterTextSplitter`. This project reimplements the same algorithm (recursive splitting across paragraph, line, sentence, and word boundaries with configurable chunk size and overlap) directly in `lib/chunk.ts`, avoiding a dependency conflict in LangChain's peer-dependency tree that broke production builds. The chunking behavior — 512-character chunks with 100-character overlap — is functionally equivalent.

### Why Gemini instead of OpenAI

The OpenAI API requires a funded billing account even for light usage. This project uses Google Gemini instead , which offers a genuinely free tier suitable for development and demo use, with no code path depending on OpenAI.

## Getting Started

### Prerequisites

- Node.js 18+
- An AstraDB database with a vector-enabled keyspace
- A Gemini API key

### Installation

```bash
git clone https://github.com/maryamarshad668/KNOTSAI_KAIEF26014.git
cd KNOTSAI_KAIEF26014
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```
ASTRA_DB_APPLICATION_TOKEN=
ASTRA_DB_API_ENDPOINT=
ASTRA_DB_NAMESPACE=default_keyspace
GEMINI_API_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
```

Generate a NextAuth secret with `openssl rand -base64 32`.

### Run locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

AstraDB collections (`users`, `documents`, `chunks`) are created automatically on first use — no manual setup required in the Astra Portal.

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
lib/
  astra.ts                    AstraDB client + collection helpers
  auth.ts                     NextAuth configuration
  chunk.ts                    Custom recursive text splitter
  gemini.ts                   Gemini embeddings + chat client
  parseDocument.ts            PDF/TXT parsing
types/                        Shared TypeScript interfaces
```

## Known Limitations

- Embeddings are generated sequentially with a short delay between calls to respect Gemini's free-tier rate limit, so very large documents take longer to ingest than a parallelized approach would.
- Vercel's default serverless function timeout applies to the upload route; extremely large PDFs may need chunked/background processing in a future iteration.

## Author

Maryam — BS Computer Science (AI Engineering), Information Technology University, Lahore
