from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.schemas import IndexChunksRequest, ValidateRequest, ValidateResponse
from app.services.qdrant_store import QdrantStore
from app.services.validator import validate_answer
from app.db import init_db, log_run
from app.config import CORS_ORIGINS

app = FastAPI(
    title="RAG Truth Validator™",
    description="Grounding & Hallucination Validator - If it's not grounded, it's not allowed.",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

store = QdrantStore()


@app.get("/")
def root():
    """Root: links to API docs and health."""
    return {
        "service": "RAG Truth Validator™",
        "docs": "/docs",
        "health": "/health",
        "openapi": "/openapi.json",
    }


@app.on_event("startup")
def _startup():
    init_db()
    try:
        store.ensure_collection()
    except Exception as e:
        print(f"Warning: Could not connect to Qdrant: {e}")
        print("Qdrant connection will be retried on first request")

@app.get("/health")
def health():
    return {"status": "ok", "service": "RAG Truth Validator"}

@app.post("/index")
def index_chunks(req: IndexChunksRequest):
    """Index document chunks into the vector store"""
    try:
        store.ensure_collection()
        n = store.upsert_chunks(req.doc_id, req.chunks, req.metadata)
        return {"indexed": n, "doc_id": req.doc_id}
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": f"Failed to index chunks: {str(e)}"}
        )

@app.post("/validate", response_model=ValidateResponse)
def validate(req: ValidateRequest):
    """Validate an answer against indexed evidence"""
    try:
        store.ensure_collection()
        result = validate_answer(
            answer=req.answer,
            provided_chunks=req.source_chunks,
            store=store,
            top_k=req.top_k,
            use_vector_search=req.use_vector_search,
        )
        log_run(req, result)
        return result
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": f"Validation failed: {str(e)}"}
        )

@app.get("/stats")
def get_stats():
    """Get validation statistics"""
    from app.db import SessionLocal, ValidationRun
    from sqlalchemy import func
    
    with SessionLocal() as s:
        total_runs = s.query(func.count(ValidationRun.id)).scalar() or 0
        avg_score = s.query(func.avg(ValidationRun.grounding_score)).scalar() or 0.0
        blocked = s.query(func.count(ValidationRun.id)).filter(ValidationRun.action == "block").scalar() or 0
        warned = s.query(func.count(ValidationRun.id)).filter(ValidationRun.action == "warn").scalar() or 0
        
        return {
            "total_validations": total_runs,
            "average_grounding_score": round(float(avg_score), 2),
            "blocked_responses": blocked,
            "warned_responses": warned
        }
