#!/usr/bin/env python
"""Demo script to ingest sample document chunks"""
import requests
import sys

API = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000"
TIMEOUT = 300  # First request can be slow (model loading)

doc_id = "demo_contract"
chunks = [
    {
        "chunk_id": "c1",
        "text": "The contract term ends on 31 March 2026.",
        "source_uri": "contract.pdf",
        "page": 1
    },
    {
        "chunk_id": "c2",
        "text": "Late delivery incurs a penalty of 2% of invoice value.",
        "source_uri": "contract.pdf",
        "page": 3
    },
    {
        "chunk_id": "c3",
        "text": "Support is provided Monday to Friday, 9am to 5pm.",
        "source_uri": "contract.pdf",
        "page": 5
    },
]

print(f"Checking API at {API}...")
try:
    health = requests.get(f"{API}/health", timeout=10)
    health.raise_for_status()
except requests.exceptions.RequestException as e:
    print(f"Cannot reach API: {e}")
    print("Make sure the API is running: uvicorn app.main:app --reload --port 8000")
    sys.exit(1)

print(f"Ingesting demo chunks to {API}/index... (first run may take 1–2 minutes while models load)")
r = requests.post(
    f"{API}/index",
    json={
        "doc_id": doc_id,
        "chunks": chunks,
        "metadata": {"department": "legal", "type": "contract"}
    },
    timeout=TIMEOUT,
)

if r.status_code == 200:
    print(f"✓ Success: {r.json()}")
else:
    print(f"✗ Error: {r.status_code} - {r.text}")
