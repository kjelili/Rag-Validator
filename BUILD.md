# Build Guide - RAG Truth Validator

This document provides step-by-step instructions for building and deploying the RAG Truth Validator application.

## Prerequisites

- **Python 3.11 or 3.12** - For backend API. Python 3.13 is not recommended: the `tokenizers` dependency has no pre-built Windows wheel and requires Rust to build from source. Use `py -3.12 -m venv venv` (or 3.11) on Windows if you have multiple versions.
- **Node.js 18+** - For frontend development
- **Docker & Docker Compose** - For Qdrant vector database and optional containerized deployment
- **Git** - For version control

## Step 1: Project Setup

### 1.1 Verify Project Structure

Ensure you have the following structure:

```
RAG Validator/
├── app/                    # Backend application
├── frontend/              # Frontend application
├── scripts/               # Utility scripts
├── docker-compose.yml     # Docker configuration
├── Dockerfile             # Backend Docker image
├── requirements.txt       # Python dependencies
└── README.md             # Project documentation
```

### 1.2 Environment Variables

Create a `.env` file in the root directory:

```bash
# Qdrant Configuration
QDRANT_URL=http://localhost:6333
COLLECTION_NAME=rag_truth_chunks

# Database
SQLITE_PATH=./rag_truth.sqlite

# Model Configuration
EMBED_MODEL=sentence-transformers/all-MiniLM-L6-v2
NLI_MODEL=cross-encoder/nli-deberta-v3-base

# Policy Thresholds
POLICY_BLOCK_THRESHOLD=0.70
POLICY_WARN_THRESHOLD=0.85

# CORS Origins
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://localhost:8080
```

## Step 2: Backend Setup

### 2.1 Create Virtual Environment

```bash
# Windows PowerShell
python -m venv venv
.\venv\Scripts\Activate.ps1

# Linux/macOS
python3 -m venv venv
source venv/bin/activate
```

### 2.2 Install Python Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- FastAPI (web framework)
- Uvicorn (ASGI server)
- Qdrant client (vector database)
- Sentence transformers (embeddings)
- Transformers (NLI models)
- SQLAlchemy (database ORM)
- Other dependencies

### 2.3 Start Qdrant Vector Database

**Windows:** Ensure **Docker Desktop** is running before using Docker Compose. Start it from the Start menu and wait until the whale icon in the system tray shows "Docker Desktop is running". If you see `open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified`, Docker Desktop is not running or not installed.

Using Docker Compose:

```bash
docker-compose up -d qdrant
```

Verify Qdrant is running:

```bash
curl http://localhost:6333/health
```

### 2.4 Start Backend API Server

**Important:** Use the same terminal where you activated the virtual environment (you should see `(venv)` in the prompt). Otherwise you may get `ModuleNotFoundError: No module named 'qdrant_client'`.

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API**: `http://localhost:8000`
- **Documentation**: `http://localhost:8000/docs`
- **Health Check**: `http://localhost:8000/health`

### 2.5 Verify Backend (Optional)

Test the health endpoint:

```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "ok", "service": "RAG Truth Validator"}
```

## Step 3: Frontend Setup

### 3.1 Navigate to Frontend Directory

```bash
cd frontend
```

### 3.2 Install Node Dependencies

```bash
npm install
```

This installs:
- React 18
- Vite (build tool)
- Tailwind CSS (styling)
- Axios (HTTP client)
- Recharts (charts)
- Lucide React (icons)

### 3.3 Configure Frontend Environment

Create `frontend/.env`:

```bash
VITE_API_URL=http://localhost:8000
```

### 3.4 Start Frontend Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3.5 Verify Frontend

Open your browser and navigate to `http://localhost:5173`. You should see the landing page.

## Step 4: Index Sample Documents

### 4.1 Run Demo Ingestion Script

In a new terminal (while backend is running):

```bash
python scripts/ingest_demo.py
```

This indexes sample document chunks for testing.

Expected output:
```json
{"indexed": 3, "doc_id": "demo_contract"}
```

## Step 5: Test the Application

### 5.1 Test Validation

1. Navigate to the Validator page in the web interface
2. Enter a sample answer: "The contract expires in March 2026 and includes a 5% penalty clause."
3. Click "Validate Answer"
4. Review the results showing:
   - Grounding score
   - Risk level
   - Action (allow/warn/block)
   - Claim-by-claim breakdown

### 5.2 Test Dashboard

1. Navigate to the Dashboard page
2. View statistics:
   - Total validations
   - Average grounding score
   - Blocked/warned responses
   - Charts showing trends

### 5.3 Test API Directly

```bash
curl -X POST http://localhost:8000/validate \
  -H "Content-Type: application/json" \
  -d '{
    "answer": "The contract expires in March 2026.",
    "use_vector_search": true,
    "top_k": 5
  }'
```

## Step 6: Production Build

### 6.1 Build Frontend

```bash
cd frontend
npm run build
```

This creates optimized production files in `frontend/dist/`

### 6.2 Docker Build (Optional)

Build all services with Docker Compose:

```bash
docker-compose up --build
```

This builds and starts:
- Qdrant vector database
- FastAPI backend
- (Note: Frontend is typically served separately in production)

## Verification Checklist

After each step, verify:

- [ ] Backend API is running (`curl http://localhost:8000/health`)
- [ ] Qdrant is accessible (`curl http://localhost:6333/health`)
- [ ] Frontend loads without errors (`http://localhost:5173`)
- [ ] Documents can be indexed (run `scripts/ingest_demo.py`)
- [ ] Validation works (test with sample answer)
- [ ] Dashboard displays statistics
- [ ] No console errors in browser developer tools
- [ ] No errors in backend logs

## Troubleshooting

### Backend Issues

**Issue**: `tokenizers` build fails with "Rust not found" or "Cargo ... is not on PATH"
- **Solution**: You are using Python 3.13; `tokenizers` has no pre-built wheel on Windows. Recreate the venv with Python 3.11 or 3.12: remove the `venv` folder, run `py -3.12 -m venv venv` (or `py -3.11 -m venv venv`), activate it, then `pip install -r requirements.txt`. Alternatively install Rust from [rustup.rs](https://rustup.rs/) and retry.

**Issue**: `ModuleNotFoundError: No module named 'qdrant_client'` (or similar)
- **Solution**: Activate the project virtual environment (`.\venv\Scripts\Activate.ps1` on Windows) and run `pip install -r requirements.txt`. Then start uvicorn in the same terminal where the venv is active. If pip install failed earlier (e.g. due to tokenizers), fix that first by using Python 3.11/3.12 for the venv.

**Issue**: `Connection refused` to Qdrant
- **Solution**: Start Qdrant with `docker-compose up -d qdrant` and wait for it to be healthy

**Issue**: Model download takes too long
- **Solution**: First run downloads models. This is normal and may take several minutes

### Frontend Issues

**Issue**: `npm install` fails
- **Solution**: Clear npm cache: `npm cache clean --force` and retry

**Issue**: API calls fail with CORS errors
- **Solution**: Ensure `CORS_ORIGINS` in `.env` includes your frontend URL

**Issue**: Page blank/errors
- **Solution**: Check browser console for errors, verify API is running

### Docker Issues

**Issue**: `open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified` (Windows)
- **Solution**: Docker Desktop is not running. Start **Docker Desktop** from the Start menu, wait until it reports "Docker Desktop is running", then run `docker-compose up -d qdrant` again. If Docker Desktop is not installed, install it from [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/).

**Issue**: `the attribute 'version' is obsolete` in docker-compose
- **Solution**: This is a warning only. The project uses a `docker-compose.yml` without the obsolete `version` field; you can ignore it if you see it from an older file.

**Issue**: Port already in use
- **Solution**: Change ports in `docker-compose.yml` or stop conflicting services

**Issue**: Container fails to start
- **Solution**: Check logs: `docker-compose logs api` or `docker-compose logs qdrant`

## Next Steps

After successful build:

1. Review the README.md for detailed usage instructions
2. Explore the API documentation at `http://localhost:8000/docs`
3. Customize policy thresholds in `.env`
4. Index your own documents
5. Integrate with your RAG system

## Support

For issues or questions:
1. Check the README.md
2. Review API documentation at `/docs`
3. Check logs for error messages
4. Verify all prerequisites are installed correctly
