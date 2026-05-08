## 1. Architecture Design
```mermaid
flowchart LR
  U["User Browser"] --> F["React + Vite Frontend"]
  F --> B["FastAPI Backend"]
  B --> G["Google Gemini 1.5 Flash API"]
  B --> S["Supabase Postgres"]
  F --> P["PDF Generation In Browser"]
```

## 2. Technology Description
- Frontend: React 18 + Vite + Tailwind CSS + React Router + Axios
- Backend: FastAPI + Uvicorn + Python multipart handling
- AI Integration: Google Generative AI SDK using model `gemini-1.5-flash`
- Database: Supabase (PostgreSQL) for `scan_history`
- PDF: `jspdf` for correction letter export in frontend
- Configuration: `.env` files on frontend and backend for runtime keys and URLs

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Homepage with upload, demo trigger, and recent scans |
| /results | Results dashboard with four sections (summary, explanation, issues, letters) |

## 4. API Definitions
```ts
type ParsedPahani = {
  owner_name: string;
  survey_number: string;
  village: string;
  taluk: string;
  total_land_area: string;
  land_type: string;
  crop_details: string;
  encumbrances: string;
  document_date?: string;
};

type Explanation = {
  english: string;
  kannada: string;
};

type IssueItem = {
  severity: "HIGH" | "MEDIUM" | "LOW";
  title: string;
  description: string;
};

type LetterItem = {
  issue_title: string;
  letter_text: string;
};
```

| Method | Endpoint | Request | Response |
|--------|----------|---------|----------|
| GET | /api/health | none | `{ status: "ok" }` |
| GET | /api/recent-scans | none | `{ scans: ScanHistory[] }` (latest 5) |
| POST | /api/analyze | `multipart/form-data` with `file` | `{ parsed, explanation, issues, letters }` |
| POST | /api/demo-result | none | `{ parsed, explanation, issues, letters }` mock payload |

Error response shape:

```json
{
  "error": "Document unclear — please upload a higher quality image"
}
```

## 5. Server Architecture Diagram
```mermaid
flowchart TD
  R["Router Layer (FastAPI Endpoints)"] --> C["Controller Layer"]
  C --> AS["Agent Service (agents.py)"]
  C --> SS["Scan Service (persistence)"]
  AS --> G["Gemini Client Wrapper"]
  SS --> SR["Supabase Repository"]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
  SCAN_HISTORY {
    uuid id PK
    timestamptz created_at
    text owner_name
    text survey_number
    text village
    int issues_count
    text summary
  }
```

### 6.2 Data Definition Language
```sql
create extension if not exists "pgcrypto";

create table if not exists public.scan_history (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_name text,
  survey_number text,
  village text,
  issues_count int not null default 0,
  summary text
);

create index if not exists idx_scan_history_created_at
  on public.scan_history (created_at desc);
```

Implementation notes:
- Keep AI agents in `backend/app/agents.py` as four separate functions.
- Run agents sequentially in `POST /api/analyze`.
- If parsing confidence is low or content unreadable, return the exact graceful error string.
- Persist successful scan results to Supabase and return payload for frontend rendering.
