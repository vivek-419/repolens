# RepoLens

RepoLens connects to GitHub via OAuth2, indexes public and private repositories into PostgreSQL with `pgvector`, and streams grounded answers with clickable source citations over Server-Sent Events (SSE).

## Architecture

- **Backend (`backend/`):** Java 21, Spring Boot 4.1, Spring Security OAuth2 Client, Spring Data JPA, Spring AI (chat + embeddings + PgVectorStore).
- **Database (`docker-compose.yml`):** PostgreSQL 16 with `pgvector`, `hstore`, and `uuid-ossp`.
- **Frontend (`client/`):** Next.js 16 (App Router), React 19, TanStack Query, Tailwind CSS v4, Phosphor Icons, Streamdown.

## Local Setup

1. **Start PostgreSQL + pgvector**
   ```bash
   docker compose up -d
   ```

2. **Configure backend secrets**
   Copy `backend/src/main/resources/application.properties.example` to `backend/src/main/resources/application.properties` and fill in your GitHub OAuth credentials (`http://localhost:8080/login/oauth2/code/github` callback) and AI API key.

3. **Run the backend** (`http://localhost:8080`)
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

4. **Run the frontend** (`http://localhost:3000`)
   ```bash
   cd client
   npm install
   npm run dev
   ```
