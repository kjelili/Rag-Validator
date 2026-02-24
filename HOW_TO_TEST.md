# How to Test This App

## Two kinds of “document”

| What | Role |
|------|------|
| **Source document (indexed)** | The “ground truth” the app uses. You **index** it once via a script. It’s stored in Qdrant as chunks. The validator checks answers **against** these chunks. |
| **Answer (what you paste)** | The text you **paste in the Validator** (e.g. a chatbot reply). The app splits it into claims and checks each claim against the indexed chunks. You don’t “paste” the source document into the UI—you index it with a script, then paste **answers** to validate. |

---

## Quick test (3 steps)

### 1. Start services

- **Terminal 1:** Qdrant + API  
  ```powershell
  docker-compose up -d qdrant
  .\venv\Scripts\Activate.ps1
  uvicorn app.main:app --reload --port 8000
  ```
- **Terminal 2:** Ingest the sample document (this is the “document we use for validation”)  
  ```powershell
  cd "C:\Users\DeLL\Desktop\Ready to deploy\RAG Validator"
  .\venv\Scripts\Activate.ps1
  python scripts/ingest_sample_document.py
  ```
  You should see: `✓ Success: {"indexed": 6, "doc_id": "acme_employee_policy"}`

- **Terminal 3 (optional):** Frontend  
  ```powershell
  cd frontend
  npm install
  npm run dev
  ```
  Open http://localhost:5173 → **Get Started** → **Validator**.

### 2. Pick which “source document” you indexed

You use **one** of these; the answers you paste must match that choice.

**Option A – Demo contract (3 chunks)**  
If you ran: `python scripts/ingest_demo.py`  
- Source facts: contract ends **31 March 2026**; late penalty **2%**; support **Mon–Fri 9am–5pm**.

**Option B – Acme employee policy (6 chunks)**  
If you ran: `python scripts/ingest_sample_document.py`  
- Source facts: **20** days leave; **5%** pension; remote **2** days/week; **90** days probation; notice **1** week (probation) / **4** weeks (after); health cover for **2** dependants.

### 3. Paste a sample answer and validate

In the **Validator** page (or POST `/validate`), you **paste an answer**—not the source document. Use one of the blocks below depending on what you indexed.

---

## Sample answers to paste (after indexing Acme policy)

**If you indexed the Acme policy** (`python scripts/ingest_sample_document.py`), use these.

**Grounded answer (high score, green claims)** — copy and paste this into the Validator:

```
Acme Corp offers 20 days annual leave. The company contributes 5% to the pension scheme. Remote work is allowed up to 2 days per week. Probation is 90 days. Notice during probation is 1 week; after probation it is 4 weeks. Health insurance covers the employee and up to 2 dependants.
```

**Hallucinated answer (lower score, red claims)** — wrong numbers on purpose:

```
Employees get 25 days leave and 10% pension. Probation is 60 days. Notice is 2 weeks. Health insurance covers 5 dependants.
```

(Real doc: 20 days, 5% pension, 90 days probation, 1/4 weeks notice, 2 dependants.)

---

## Sample answers to paste (after indexing demo contract)

**If you indexed the demo contract** (`python scripts/ingest_demo.py`), use these.

**Grounded answer:**

```
The contract term ends on 31 March 2026. Late delivery incurs a penalty of 2% of invoice value. Support is Monday to Friday, 9am to 5pm.
```

**Hallucinated answer (wrong penalty %):**

```
The contract expires in March 2026 and includes a 5% penalty clause.
```

(Doc says **2%** penalty, not 5%.)

---

## What you’ll see

- **Grounding score (0–100):** Higher = more of the pasted answer is supported by the indexed chunks.
- **Risk level / Action:** allow / warn / block based on your policy.
- **Claim analysis:** Each sentence of the pasted answer is labeled **grounded** (green), **partial** (yellow), or **hallucinated** (red), with the best matching chunk shown as evidence.

---

## Summary

| Step | What you do |
|------|-------------|
| 1 | Index a **source document** with `ingest_demo.py` or `ingest_sample_document.py` (this is the “document we use for validation”). |
| 2 | Open the Validator (UI or API). |
| 3 | **Paste an answer** (e.g. one of the sample answers above)—not the source document. |
| 4 | Click **Validate Answer** and read the score and claim breakdown. |

The **document used for validation** is whatever you indexed in step 1. The **sample document** you paste in the app is the **answer** you want checked against that indexed document.
