# RAG Truth Validator – Build & Process Documentation

This document describes the build process, verification steps, and design decisions for the RAG Truth Validator application.

---

## 1. Architecture Overview

- **Backend**: FastAPI (Python 3.11+), Qdrant vector store, NLI-based grounding validation, SQLite for run logging.
- **Frontend**: React 18 + Vite, Tailwind CSS, no Streamlit. Single-page app with Landing, Validator, and Dashboard.
- **Cursor rules**: Architecture (vertical-slice guidance), Tailwind (token-first, Prettier), React/TS standards (focus-visible, accessibility), Remotion (demo video).

---

## 2. Build Steps (Step-by-Step)

### Step 1: Environment & Dependencies

1. **Backend**
   - Create venv: `python -m venv venv`
   - Activate: `.\venv\Scripts\Activate.ps1` (Windows) or `source venv/bin/activate` (Linux/macOS)
   - Install: `pip install -r requirements.txt`
   - Optional: Create `.env` with `QDRANT_URL`, `COLLECTION_NAME`, `SQLITE_PATH`, `POLICY_*`, `CORS_ORIGINS`

2. **Frontend**
   - `cd frontend`
   - `npm install`
   - Optional: `frontend/.env` with `VITE_API_URL=http://localhost:8000`

**Verification**: No install errors; `pip list` and `npm list` show expected packages.

---

### Step 2: Start Infrastructure

1. Start Qdrant: `docker-compose up -d qdrant`
2. Confirm: `curl http://localhost:6333/health`

**Verification**: Qdrant returns healthy status.

---

### Step 3: Start Backend

1. From repo root: `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`
2. Check: `curl http://localhost:8000/health` → `{"status":"ok","service":"RAG Truth Validator"}`

**Verification**: Health endpoint returns OK; `/docs` loads.

---

### Step 4: Start Frontend

1. From `frontend`: `npm run dev`
2. Open: `http://localhost:5173`

**Verification**: Landing page loads; no console errors; navigation to Validator and Dashboard works.

---

### Step 5: Index Demo Data

1. With backend running: `python scripts/ingest_demo.py`
2. Expect: `{"indexed": 3, "doc_id": "demo_contract"}` (or similar)

**Verification**: Index response success; no 500 from `/index`.

---

### Step 6: Run Validation Flow

1. In UI: go to Validator, paste: *"The contract expires in March 2026 and includes a 5% penalty clause."*
2. Click **Validate Answer**
3. Confirm: Grounding score (0–100), risk level, action, and claim breakdown with evidence appear.

**Verification**: Result matches backend (e.g. one claim grounded, one hallucinated); score is 0–100 in UI (API returns 0–1, frontend multiplies by 100).

---

### Step 7: Check Dashboard

1. Go to Dashboard
2. Confirm: Total validations, average grounding score, blocked/warned counts; charts render.

**Verification**: Stats match previous validations; no failed API calls.

---

### Step 8: Production Build

1. Frontend: `cd frontend && npm run build`
2. Confirm: `frontend/dist` created; no build errors.

**Verification**: Build exits 0; assets and index.html present in `dist`.

---

## 3. Design & UI/UX Implementation

- **Landing**: Hero with tagline, problem/solution/features sections, CTAs. High contrast (gray-900 text on light backgrounds). Subtle motion (fade-in, slide-up with stagger). Responsive typography and spacing.
- **Validator**: Answer textarea, validate button, results with grounding score (0–100), risk/action badges, claim cards with status (grounded/partial/hallucinated) and evidence. Focus-visible on interactive elements.
- **Dashboard**: Stat cards, line chart (score trend), bar chart (action distribution). Loading and error states with retry.
- **Navigation**: Sticky nav with logo (back to landing) and Validator/Dashboard. Touch-friendly min heights (44–48px), focus-visible rings.
- **Tokens**: Primary palette in `tailwind.config.js`; spacing scale (4, 6, 8, 12, 16, 20, 24). Typography: Inter (1–2 fonts max).
- **Accessibility**: `focus-visible` on buttons/inputs; semantic HTML; labels on inputs; `aria-hidden` on decorative icons.

---

## 4. API Contract Notes

- **Grounding score**: Backend returns `grounding_score` in **[0, 1]**. Frontend displays and uses for progress bar as **0–100** (multiply by 100).
- **Endpoints**: `GET /health`, `POST /index`, `POST /validate`, `GET /stats`. CORS and request/response shapes documented in `app/schemas.py` and README.

---

## 5. Demo Video (Remotion)

A separate Remotion-based project is provided for generating a **promotional demo video** (advertisement). See:

- `frontend/src/remotion/` (or project root `remotion/`) for composition and scenes
- `.cursor/rules/remotion.mdc` and `remotion-generator.mdc` for Remotion standards (deterministic renders, schema-driven props, no `Math.random`/network in render)

The demo video is produced **after** the app build is completed, tested, and verified.

---

## 6. Verification Checklist

After a full run-through:

- [ ] Backend health OK
- [ ] Qdrant reachable
- [ ] Frontend dev server runs; landing, validator, dashboard load
- [ ] Demo ingest succeeds
- [ ] Validation returns results; score shown 0–100
- [ ] Dashboard shows stats and charts
- [ ] `npm run build` succeeds
- [ ] No uncaught errors in browser console or server logs

---

## 7. References

- **README.md**: User-facing setup and usage
- **BUILD.md**: Detailed build and troubleshooting
- **PROJECT_SUMMARY.md**: Feature and component summary
- **doc_content.txt** / **Rag Truth.docx**: Product and architecture spec (source of requirements)
