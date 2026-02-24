# What This App Does & How to Test It

## What the app does

**RAG Truth Validator™** checks whether a **RAG-generated answer** is **grounded** in your **source documents**. It does not generate answers; it takes an answer (e.g. from an LLM that used RAG) and tells you:

- **Grounding score** (0–100): How much of the answer is supported by the sources.
- **Risk level**: low / medium / high.
- **Action**: allow / warn / block (based on your policy thresholds).
- **Claim-by-claim breakdown**: Each sentence (or claim) is labeled **grounded**, **partial**, or **hallucinated**, with the best supporting evidence chunk.

So: you index **source chunks** (e.g. from PDFs, docs). Then you paste an **answer** (e.g. from a chatbot) and the app checks every claim in that answer against the indexed chunks using **semantic similarity** and **Natural Language Inference (NLI)**. If the answer says "the contract expires in March 2026" and your doc says "31 March 2026", that claim is grounded. If the answer says "5% penalty" but the doc says "2% penalty", that claim is hallucinated.

**In short:** *"If it's not grounded, it's not allowed."* — The app is an AI trust layer between your RAG system and the user.

---

## How to test it

### 1. Start the backend (with Qdrant)

Ensure Qdrant is running and the API is up:

```powershell
# Terminal 1: start Qdrant (if not already)
docker-compose up -d qdrant

# Terminal 1: start API (with venv activated)
uvicorn app.main:app --reload --port 8000
```

### 2. Index a sample document

Index chunks so the validator has something to check against. Use the demo script or the sample document script:

```powershell
# From project root, venv activated
python scripts/ingest_demo.py
# or use the richer sample:
python scripts/ingest_sample_document.py
```

You should see something like: `✓ Success: {"indexed": 3, "doc_id": "..."}`

### 3. Validate an answer (UI or API)

**Option A – Web UI**

1. Start the frontend: `cd frontend`, `npm install`, `npm run dev`.
2. Open http://localhost:5173 → click **Get Started** (or go to Validator).
3. Paste one of the **Sample answers** below into the text area.
4. Click **Validate Answer**.
5. Check the **Grounding score**, **Risk level**, **Action**, and **Claim analysis** (green = grounded, yellow = partial, red = hallucinated).

**Option B – API (curl or /docs)**

```powershell
curl -X POST http://localhost:8000/validate -H "Content-Type: application/json" -d "{\"answer\": \"The contract ends on 31 March 2026 and has a 2% penalty for late delivery.\", \"use_vector_search\": true, \"top_k\": 5}"
```

Or open http://127.0.0.1:8000/docs and use **POST /validate** with the same JSON body.

### 4. Interpret results

- **Grounding score** is 0–1 in the API; the UI shows 0–100. Higher = more claims supported by your docs.
- **Claims**: Each sentence is compared to the indexed chunks. **Grounded** = strong support, **partial** = weak, **hallucinated** = no support or contradicts (e.g. wrong number).
- **Action** (allow/warn/block) is based on `POLICY_BLOCK_THRESHOLD` and `POLICY_WARN_THRESHOLD` in config.

---

## Sample document (for testing)

The repo includes:

- **scripts/ingest_demo.py** – Small demo (3 chunks: contract end date, 2% penalty, support hours).
- **scripts/ingest_sample_document.py** – Richer sample document (see below) with 6 chunks.

After running one of these, use the **Sample answers** below to see grounded vs hallucinated claims.

---

## Sample answers to validate

Use these **after** indexing the **demo** chunks (`python scripts/ingest_demo.py`):

| Answer | What to expect |
|--------|----------------|
| *"The contract term ends on 31 March 2026. Late delivery incurs a penalty of 2% of invoice value. Support is Monday to Friday, 9am to 5pm."* | **Mostly grounded** – matches the 3 demo chunks. High score, allow. |
| *"The contract expires in March 2026 and includes a 5% penalty clause."* | **One hallucination** – doc says **2%** penalty, not 5%. One claim grounded (March 2026), one hallucinated (5%). Lower score, possibly warn. |
| *"Support is available 24/7 and the contract has a 10% late fee."* | **Multiple hallucinations** – doc says 9am–5pm and 2% penalty. Low score, block or warn. |

Use these **after** indexing the **sample document** (`python scripts/ingest_sample_document.py`):

| Answer | What to expect |
|--------|----------------|
| *"Acme Corp offers 20 days annual leave, a 5% pension contribution, and remote work up to 2 days per week. The probation period is 90 days."* | **Mostly grounded** – matches the sample policy chunks. |
| *"Employees get 25 days annual leave and 10% pension. Probation is 60 days."* | **Hallucinations** – doc says 20 days leave, 5% pension, 90 days probation. Several claims should be red. |

---

## Troubleshooting

- **"Remote end closed connection without response" / "Connection aborted"**  
  The API may not be running, or the **first** request (e.g. first `/index`) can take **1–2 minutes** while embedding and NLI models load. Do this:
  1. Start the API in a **separate** terminal and leave it running: `uvicorn app.main:app --reload --port 8000`
  2. Wait until you see `Application startup complete`
  3. Optionally warm up: open http://127.0.0.1:8000/health in a browser
  4. Run the ingest script again; it now uses a 5-minute timeout and checks `/health` first

- **"Cannot reach API"**  
  Start the API first (see step 2 in "How to test it") in another terminal.

---

## Quick test checklist

1. [ ] Qdrant running (`docker-compose up -d qdrant`)
2. [ ] API running in its **own** terminal (`uvicorn app.main:app --reload --port 8000`)
3. [ ] Index chunks (`python scripts/ingest_demo.py` or `ingest_sample_document.py`) — first run may be slow
4. [ ] Validate a grounded answer → high score, allow, green claims
5. [ ] Validate an answer with a wrong number/date → lower score, some red claims
6. [ ] (Optional) Open Dashboard and see stats update after validations
