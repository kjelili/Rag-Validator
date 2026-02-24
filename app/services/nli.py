from transformers import pipeline
from app.config import NLI_MODEL

_nli = None

def get_nli():
    global _nli
    if _nli is None:
        # For cross-encoder models, we use text-classification with text_pair
        try:
            _nli = pipeline(
                "text-classification",
                model=NLI_MODEL,
                return_all_scores=True
            )
        except Exception as e:
            # Fallback: try zero-shot classification
            _nli = pipeline(
                "zero-shot-classification",
                model=NLI_MODEL
            )
    return _nli

def entailment_score(premise: str, hypothesis: str) -> float:
    nli = get_nli()
    try:
        # Try different input formats based on model type
        if 'cross-encoder' in NLI_MODEL.lower():
            # Cross-encoder models accept text_pair
            try:
                out = nli({"text": premise, "text_pair": hypothesis})[0]
            except (TypeError, KeyError):
                # Fallback: use tuple format
                out = nli(premise, hypothesis)[0]
        elif 'deberta' in NLI_MODEL.lower() or 'roberta' in NLI_MODEL.lower() or 'mnli' in NLI_MODEL.lower():
            # Try text_pair first, then fallback to concatenation
            try:
                out = nli({"text": premise, "text_pair": hypothesis})[0]
            except (TypeError, KeyError):
                combined = f"{premise} [SEP] {hypothesis}"
                out = nli(combined)[0]
        else:
            # Fallback: concatenate with separator
            combined = f"{premise} [SEP] {hypothesis}"
            out = nli(combined)[0]
        
        # Handle different output formats
        if isinstance(out, list):
            # List of dicts with label and score
            scores = {str(d.get("label", "")).lower(): float(d.get("score", 0)) for d in out}
        elif isinstance(out, dict):
            if "labels" in out and "scores" in out:
                # Zero-shot classification format
                scores = {str(label).lower(): float(score) for label, score in 
                         zip(out["labels"], out["scores"])}
            else:
                # Direct dict format
                scores = {str(k).lower(): float(v) for k, v in out.items() if isinstance(v, (int, float))}
        else:
            # Fallback: convert to dict
            scores = {}
        
        # Extract entailment score
        ent = 0.0
        for k, v in scores.items():
            if "entail" in k:
                ent = float(v)
                break
        
        # If no entailment label found, use the highest score
        if ent == 0.0 and scores:
            ent = max(float(v) for v in scores.values())
        
        return ent
    except Exception as e:
        # Fallback: simple semantic similarity heuristic
        # This is a basic fallback if NLI fails
        words_premise = set(premise.lower().split())
        words_hypothesis = set(hypothesis.lower().split())
        if len(words_hypothesis) == 0:
            return 0.0
        overlap = len(words_premise & words_hypothesis) / len(words_hypothesis)
        # Scale to approximate entailment score
        return min(overlap * 1.2, 1.0)
