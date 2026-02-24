from app.schemas import ValidateResponse, ClaimResult, Chunk
from app.services.claims import extract_claims
from app.services.nli import entailment_score
from app.services.scoring import classify_claim, aggregate_score, policy_action

def _best_evidence_for_claim(claim: str, chunks):
    best = None
    best_ent = -1.0
    for c in chunks:
        ent = entailment_score(c.text, claim)
        if ent > best_ent:
            best_ent = ent
            best = c
    return best, best_ent

def validate_answer(answer: str, provided_chunks, store, top_k: int = 5, use_vector_search: bool = True):
    claims = extract_claims(answer)
    results = []
    entailments = []
    
    for claim in claims:
        if use_vector_search or not provided_chunks:
            hits = store.search(claim, top_k=top_k)
            candidates = []
            for h in hits:
                p = h.payload
                candidates.append(
                    Chunk(
                        chunk_id=p.get("chunk_id", ""),
                        text=p.get("text", ""),
                        source_uri=p.get("source_uri"),
                        page=p.get("page"),
                    )
                )
        else:
            candidates = provided_chunks[:top_k]
        
        if not candidates:
            # No evidence found
            results.append(
                ClaimResult(
                    claim=claim,
                    status="hallucinated",
                    entailment=0.0,
                    best_evidence=None,
                )
            )
            entailments.append(0.0)
            continue
        
        best_chunk, best_ent = _best_evidence_for_claim(claim, candidates)
        entailments.append(best_ent)
        results.append(
            ClaimResult(
                claim=claim,
                status=classify_claim(best_ent),
                entailment=best_ent,
                best_evidence=best_chunk,
            )
        )
    
    grounding_score = aggregate_score(entailments)
    risk_level, action = policy_action(grounding_score)
    
    return ValidateResponse(
        grounding_score=float(round(grounding_score, 4)),
        risk_level=risk_level,
        action=action,
        claims=results,
    )
