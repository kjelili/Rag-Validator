import hashlib
from qdrant_client import QdrantClient
from qdrant_client.http.models import Distance, VectorParams, PointStruct
from app.config import QDRANT_URL, COLLECTION_NAME
from app.services.embeddings import embed_texts


def _point_id(doc_id: str, chunk_id: str) -> int:
    """Deterministic 64-bit unsigned integer ID for Qdrant (no string IDs)."""
    key = f"{doc_id}:{chunk_id}".encode("utf-8")
    h = hashlib.sha256(key).digest()[:8]
    return int.from_bytes(h, "big") & 0x7FFFFFFFFFFFFFFF

class QdrantStore:
    def __init__(self):
        self.client = QdrantClient(url=QDRANT_URL)

    def ensure_collection(self, vector_size: int = 384):
        # MiniLM-L6-v2 outputs 384 dims
        existing = [c.name for c in self.client.get_collections().collections]
        if COLLECTION_NAME not in existing:
            self.client.create_collection(
                collection_name=COLLECTION_NAME,
                vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE),
            )

    def upsert_chunks(self, doc_id, chunks, metadata):
        texts = [c.text for c in chunks]
        vectors = embed_texts(texts)
        points = []
        for i, c in enumerate(chunks):
            payload = {
                "doc_id": doc_id,
                "chunk_id": c.chunk_id,
                "text": c.text,
                "source_uri": c.source_uri,
                "page": c.page,
                **metadata,
            }
            points.append(PointStruct(
                id=_point_id(doc_id, c.chunk_id),
                vector=vectors[i],
                payload=payload,
            ))
        self.client.upsert(collection_name=COLLECTION_NAME, points=points)
        return len(points)

    def search(self, query_text: str, top_k: int = 5):
        qvec = embed_texts([query_text])[0]
        hits = self.client.search(
            collection_name=COLLECTION_NAME,
            query_vector=qvec,
            limit=top_k,
            with_payload=True,
        )
        return hits
