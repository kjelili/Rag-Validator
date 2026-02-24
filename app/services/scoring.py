from app.config import POLICY_BLOCK_THRESHOLD, POLICY_WARN_THRESHOLD

def classify_claim(ent: float):
    # Tunable thresholds
    if ent >= 0.85:
        return "grounded"
    if ent >= 0.70:
        return "partial"
    return "hallucinated"

def aggregate_score(entailments):
    if not entailments:
        return 0.0
    return sum(entailments) / len(entailments)

def policy_action(grounding_score: float):
    if grounding_score < POLICY_BLOCK_THRESHOLD:
        return "high", "block"
    if grounding_score < POLICY_WARN_THRESHOLD:
        return "medium", "warn"
    return "low", "allow"
