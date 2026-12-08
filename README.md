# RepoLens

RepoLens is a full-stack codebase assistant that connects to GitHub via OAuth2, indexes public and private repositories into PostgreSQL (`pgvector`), and streams retrieval-augmented answers with clickable file citations.

## Architecture

```mermaid
flowchart LR
  User["Browser (Next.js :3000)"] -->|GitHub OAuth2 & REST / SSE| API["Spring Boot API (:8080)"]
  API -->|Tree & File Contents| GitHub["GitHub REST API"]
  API -->|Embeddings & Streaming Chat| LLM["LLM / Embedding API"]
  API -->|Users, Sessions, Messages, Vectors| DB[("PostgreSQL + pgvector (:5433)")]
```

### How It Works
1. **Auth & Sync:** Users sign in with GitHub OAuth2 (`read:user,repo`). Access tokens are AES-encrypted via `TextEncryptor` before storage in PostgreSQL.
2. **Async Indexing:** `IndexingService` fetches the repository tree, filters out build artifacts/lockfiles (`CodeFileFilter`), splits source files into chunks (`CodeChunker`), and stores vector embeddings in `pgvector`.
3. **RAG Chat:** `CodeContextRetriever` runs cosine similarity search (top 8 chunks), `ChatPromptBuilder` grounds the prompt, and `ChatStreamHandler` streams tokens over SSE (`SseEmitter`) with source file citations.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, TanStack Query, Tailwind CSS v4 |
| Backend | Java 21, Spring Boot 4.1, Spring Security OAuth2, Spring Data JPA, Spring AI |
| Database | PostgreSQL 16 + `pgvector` (Docker) |

## Quick Start

1. **Start PostgreSQL + pgvector**
   ```bash
   docker compose up -d
   ```

2. **Configure backend secrets**
   Copy [application.properties.example](backend/src/main/resources/application.properties.example) to `backend/src/main/resources/application.properties` and add your GitHub OAuth credentials (callback: `http://localhost:8080/login/oauth2/code/github`) and AI API key.

3. **Run the backend** (`http://localhost:8080`)
   ```bash
   cd backend && ./mvnw spring-boot:run
   ```

4. **Run the frontend** (`http://localhost:3000`)
   ```bash
   cd client && npm install && npm run dev
   ```

## Screenshots

See [UI Screenshots](docs/SCREENSHOTS.md).
