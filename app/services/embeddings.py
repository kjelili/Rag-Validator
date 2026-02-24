from sentence_transformers import SentenceTransformer
from app.config import EMBED_MODEL

_model = None

def get_embedder() -> SentenceTransformer:
    global _model
    if _model is None:
        _model = SentenceTransformer(EMBED_MODEL)
    return _model

def embed_texts(texts):
    model = get_embedder()
    return model.encode(texts, normalize_embeddings=True).tolist()
