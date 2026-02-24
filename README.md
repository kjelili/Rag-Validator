# RAG Truth Validator™

> "If it's not grounded, it's not allowed."

**RAG Truth Validator** is an AI governance and trust platform that provides automated validation and observability for RAG (Retrieval-Augmented Generation) systems. It performs semantic forensics on every generated response, ensuring that every factual claim is grounded in source documents.

## 🌟 Features

### Core Capabilities

- **Claim-Level Grounding Verification**: Breaks answers into atomic factual claims and verifies each independently against source documents
- **Grounding Score™**: Normalized 0-100 score per answer, providing clear trust metrics
- **Natural Language Inference (NLI)**: Uses state-of-the-art NLI models for accurate claim verification
- **Policy & Guardrails**: Configurable rules to block, warn, or annotate responses based on grounding scores
- **Explainability Layer**: Visual highlighting and citation confidence transforms AI from a black box into a glass box
- **Observability Dashboard**: Comprehensive analytics and metrics tracking

### Visual Design

- **Clean & Modern**: Purposeful, high-contrast design for readability and accessibility
- **Responsive**: Touch-friendly interactions, flexible grid layouts, consistent behavior across desktop, tablet, and mobile
- **Subtle Motion**: Guided attention without distraction
- **Typography**: Restrained typography system using Inter font

## 🏗️ Architecture

### Backend (FastAPI)

```
app/
├── main.py              # FastAPI application with endpoints
├── config.py            # Configuration and environment variables
├── schemas.py           # Pydantic models for API requests/responses
├── db.py                # SQLite database models and logging
└── services/
    ├── embeddings.py    # Sentence transformer embeddings
    ├── qdrant_store.py  # Vector database operations
    ├── nli.py           # Natural Language Inference service
    ├── claims.py        # Claim extraction from answers
    ├── validator.py     # Main validation orchestration
    └── scoring.py       # Grounding score calculation and policy
```

### Frontend (React + Vite)

```
frontend/
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx    # Beautiful landing page
│   │   ├── ValidatorPage.jsx  # Main validation interface
│   │   ├── DashboardPage.jsx  # Analytics dashboard
│   │   └── Navigation.jsx     # Navigation component
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
└── ...
```

## 🚀 Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- Docker and Docker Compose (for Qdrant)

### Backend Setup

1. **Clone the repository**
   ```bash
   cd "RAG Validator"
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

5. **Start Qdrant (using Docker)**
   ```bash
   docker-compose up -d qdrant
   ```

6. **Start the API server**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

   Or using Docker Compose:
   ```bash
   docker-compose up --build
   ```

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env if API URL differs from default
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173`

## 📖 Usage

### Indexing Documents

Before validating answers, you need to index your source documents:

```bash
python scripts/ingest_demo.py
```

Or programmatically:

```python
import requests

chunks = [
    {
        "chunk_id": "c1",
        "text": "The contract term ends on 31 March 2026.",
        "source_uri": "contract.pdf",
        "page": 1
    },
    # ... more chunks
]

response = requests.post("http://localhost:8000/index", json={
    "doc_id": "demo_contract",
    "chunks": chunks,
    "metadata": {"department": "legal"}
})
```

### Validating Answers

Use the web interface at `http://localhost:5173`, or via API:

```bash
curl -X POST http://localhost:8000/validate \
  -H "Content-Type: application/json" \
  -d '{
    "answer": "The contract expires in March 2026 and includes a 5% penalty clause.",
    "use_vector_search": true,
    "top_k": 5
  }'
```

### API Endpoints

- `GET /health` - Health check
- `POST /index` - Index document chunks
- `POST /validate` - Validate an answer
- `GET /stats` - Get validation statistics

See `/docs` endpoint for interactive API documentation.

## 🎨 Design Principles

This application follows strict design principles:

- **Visual Design**: Clean, modern, purposeful with high contrast for readability
- **Spacing**: Consistent spacing using a defined scale
- **Typography**: Restrained system with 1-2 fonts (Inter)
- **Motion**: Subtle animations to guide attention, not distract
- **Responsiveness**: Touch-friendly, flexible layouts, native feel on all devices

## 🧪 Testing

### Manual Testing

1. Start backend: `uvicorn app.main:app --reload`
2. Start frontend: `npm run dev` (in frontend directory)
3. Navigate to `http://localhost:5173`
4. Use the Validator page to test validation
5. Check Dashboard for statistics

### Integration Testing

```bash
# Index demo documents
python scripts/ingest_demo.py

# Validate an answer
curl -X POST http://localhost:8000/validate \
  -H "Content-Type: application/json" \
  -d '{"answer": "The contract expires in March 2026.", "use_vector_search": true, "top_k": 5}'
```

## 📊 Monitoring

Access the observability dashboard at `/dashboard` to view:

- Total validations
- Average grounding scores
- Blocked/warned responses
- Score trends over time
- Action distribution

## 🔧 Configuration

Key configuration options in `.env`:

- `POLICY_BLOCK_THRESHOLD`: Score below which responses are blocked (default: 0.70)
- `POLICY_WARN_THRESHOLD`: Score below which responses trigger warnings (default: 0.85)
- `EMBED_MODEL`: Sentence transformer model for embeddings
- `NLI_MODEL`: NLI model for entailment checking

## 🐳 Docker Deployment

Full stack deployment with Docker Compose:

```bash
docker-compose up --build
```

This starts:
- Qdrant vector database on port 6333
- FastAPI backend on port 8000
- Frontend on port 5173 (development mode)

## 📝 Project Structure

```
RAG Validator/
├── app/                    # Backend application
│   ├── main.py            # FastAPI app
│   ├── config.py          # Configuration
│   ├── schemas.py         # Data models
│   ├── db.py              # Database
│   └── services/          # Business logic
├── frontend/              # Frontend application
│   ├── src/
│   │   └── components/    # React components
│   └── package.json
├── scripts/               # Utility scripts
├── docker-compose.yml     # Docker configuration
├── Dockerfile             # Backend Docker image
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## 🔐 Security & Compliance

- Immutable audit logs
- Evidence preservation
- Model output traceability
- Role-based access (enterprise feature)
- On-prem/air-gapped deployment support

## 🎬 Demo Video (Remotion)

A **promotional demo video** for advertisement is generated using Remotion. After the app is built and verified:

```bash
cd remotion
npm install
npm start    # Remotion Studio
npm run render   # Render to out/demo.mp4
```

See `remotion/README.md` and `.cursor/rules/remotion.mdc` for structure and standards (deterministic renders, schema-driven props).

## 📋 Process Documentation

- **PROCESS.md** – Step-by-step build, verification, and design notes
- **BUILD.md** – Detailed build and troubleshooting

## 🚧 Future Enhancements

- Atomic claim extraction with LLM
- Hallucination type detection
- Evidence span highlighting
- Self-healing RAG
- Model benchmarking
- Training signal export

## 📄 License

Copyright © 2024 RAG Truth Validator. All rights reserved.

## 🤝 Support

For issues, questions, or contributions, please refer to the project documentation or contact the development team.

---

**Built with ❤️ for AI governance and trust**
