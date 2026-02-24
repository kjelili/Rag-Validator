from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class Chunk(BaseModel):
    chunk_id: str
    text: str
    source_uri: Optional[str] = None
    page: Optional[int] = None

class IndexChunksRequest(BaseModel):
    doc_id: str
    chunks: List[Chunk]
    metadata: Dict[str, Any] = Field(default_factory=dict)

class ValidateRequest(BaseModel):
    answer: str
    # chunks from your RAG retriever (optional; if absent, vector search is required)
    source_chunks: List[Chunk] = Field(default_factory=list)
    # whether to ignore provided chunks and do vector search instead
    use_vector_search: bool = True
    top_k: int = 5

class ClaimResult(BaseModel):
    claim: str
    status: str  # grounded | partial | hallucinated
    entailment: float
    best_evidence: Optional[Chunk] = None

class ValidateResponse(BaseModel):
    grounding_score: float
    risk_level: str           # low | medium | high
    action: str               # allow | warn | block
    claims: List[ClaimResult]
