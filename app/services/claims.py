import re

_SENT_SPLIT = re.compile(r'(?<=[.!?])\s+')

def extract_claims(answer: str):
    # MVP: split into sentence-level "claims"
    sents = [s.strip() for s in _SENT_SPLIT.split(answer.strip()) if s.strip()]
    # Drop very short fragments
    return [s for s in sents if len(s) >= 8]
