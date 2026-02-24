import os
from dotenv import load_dotenv

load_dotenv()

QDRANT_URL = os.getenv("QDRANT_URL", "http://localhost:6333")
COLLECTION_NAME = os.getenv("COLLECTION_NAME", "rag_truth_chunks")
SQLITE_PATH = os.getenv("SQLITE_PATH", "./rag_truth.sqlite")
EMBED_MODEL = os.getenv("EMBED_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
NLI_MODEL = os.getenv("NLI_MODEL", "cross-encoder/nli-deberta-v3-base")
POLICY_BLOCK_THRESHOLD = float(os.getenv("POLICY_BLOCK_THRESHOLD", "0.70"))
POLICY_WARN_THRESHOLD = float(os.getenv("POLICY_WARN_THRESHOLD", "0.85"))

# CORS settings
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
