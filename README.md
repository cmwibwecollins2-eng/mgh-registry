# Hospital Registry — Starter Workspace

This workspace contains a minimal full-stack starter for a hospital registry system used by the registry office.

Stack
- Frontend: React + TypeScript (Vite)
- Backend: Spring Boot (Java 17, Maven)
- Database: PostgreSQL
- Orchestration: Docker Compose

Quick start (Docker Desktop required)

1. Copy `.env.example` to `.env` and adjust if needed.

2. From the workspace root run:

```powershell
docker compose up --build
```

3. Frontend will be available at http://localhost:3000 and backend at http://localhost:8080

API
- GET `/api/patients` — list patients
- POST `/api/patients` — create patient (JSON body)

Notes
- The backend reads DB connection from environment variables (see `.env.example`).
- This is a minimal scaffold: add authentication, validation, and production readiness later.
