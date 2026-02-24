# Quick Start – RAG Truth Validator

Follow these steps in order. Use **PowerShell** from the project root:  
`C:\Users\DeLL\Desktop\Ready to deploy\RAG Validator`

---

## 0. Use Python 3.11 or 3.12 (important)

The project uses `transformers` and `tokenizers`. On **Python 3.13**, `tokenizers` has no pre-built Windows wheel and pip will try to build it from source, which requires **Rust** and often fails.

**Check your Python version:**

```powershell
python --version
```

If you see **3.13**, create the venv with **3.9, 3.11, or 3.12** instead (if installed):

```powershell
# List installed Pythons (Windows)
py -0

# Create venv with an available version (use whichever you have)
py -3.12 -m venv venv
# or: py -3.11 -m venv venv
# or: py -3.9 -m venv venv
```

If you **only** have 3.13, either install Python 3.12 from [python.org](https://www.python.org/downloads/) and use it for the venv, or install Rust from [rustup.rs](https://rustup.rs/) and retry `pip install -r requirements.txt`.

---

## 1. Create and activate a virtual environment

**If you already created a venv with Python 3.13 and pip install failed**, remove it and recreate with 3.11/3.12:

```powershell
# Remove old venv (optional)
Remove-Item -Recurse -Force venv

# Create venv with Python 3.12, 3.11, or 3.9 (use whichever py -0 shows)
py -3.12 -m venv venv
# or: py -3.11 -m venv venv
# or: py -3.9 -m venv venv

.\venv\Scripts\Activate.ps1
```

You should see `(venv)` in your prompt. If you get an execution policy error, run once:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 2. Install Python dependencies

```powershell
pip install -r requirements.txt
```

This installs FastAPI, uvicorn, qdrant-client, sentence-transformers, and the rest. It can take a few minutes (especially torch/transformers).

---

## 3. Start Qdrant (Docker)

Ensure **Docker Desktop** is running, then:

```powershell
docker-compose up -d qdrant
```

---

## 4. Start the API server

With the **same terminal** where you activated the venv (so you still see `(venv)`):

```powershell
uvicorn app.main:app --reload --port 8000
```

API will be at: http://127.0.0.1:8000 (docs at http://127.0.0.1:8000/docs)

---

## 5. (Optional) Index demo data

In a **new** PowerShell window, from the project root:

```powershell
.\venv\Scripts\Activate.ps1
python scripts/ingest_demo.py
```

---

## 6. (Optional) Start the frontend

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `tokenizers` build fails, "Rust not found" / "Cargo ... is not on PATH" | You're on **Python 3.13**; `tokenizers` has no Windows wheel. Use **Python 3.9, 3.11, or 3.12** for the venv: remove `venv`, then `py -3.9 -m venv venv` (or 3.11/3.12 if installed), activate, and `pip install -r requirements.txt` again. Or install Rust from [rustup.rs](https://rustup.rs/) and retry. |
| `No suitable Python runtime found` for `py -3.12` | You don't have 3.12 installed. Use a version you have: run `py -0` and then `py -3.9 -m venv venv` (or 3.11). |
| `No module named 'qdrant_client'` | You're not in the venv or pip install didn't complete. Activate venv (step 1), run `pip install -r requirements.txt` (step 2), then start uvicorn in the **same** terminal. |
| `open //./pipe/dockerDesktopLinuxEngine` | Start Docker Desktop and wait until it's running, then run step 3 again. |
| Execution policy error on `Activate.ps1` | Run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` once. |
