#!/usr/bin/env python
"""Ingest a sample document (Acme Corp Employee Policy) for testing the validator."""
import requests
import sys

API = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000"
# First /index request can be slow (model loading); use a long timeout
TIMEOUT = 300

doc_id = "acme_employee_policy"
chunks = [
    {
        "chunk_id": "p1",
        "text": "Acme Corp offers 20 days annual leave per year, plus public holidays.",
        "source_uri": "employee_policy.pdf",
        "page": 1,
    },
    {
        "chunk_id": "p2",
        "text": "The company contributes 5% of base salary to the pension scheme.",
        "source_uri": "employee_policy.pdf",
        "page": 2,
    },
    {
        "chunk_id": "p3",
        "text": "Remote work is allowed up to 2 days per week with manager approval.",
        "source_uri": "employee_policy.pdf",
        "page": 3,
    },
    {
        "chunk_id": "p4",
        "text": "The probation period is 90 days for all new employees.",
        "source_uri": "employee_policy.pdf",
        "page": 4,
    },
    {
        "chunk_id": "p5",
        "text": "Notice period during probation is 1 week; after probation it is 4 weeks.",
        "source_uri": "employee_policy.pdf",
        "page": 5,
    },
    {
        "chunk_id": "p6",
        "text": "Health insurance covers the employee and up to 2 dependants.",
        "source_uri": "employee_policy.pdf",
        "page": 6,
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

print(f"Ingesting sample document to {API}/index... (first run may take 1–2 minutes while models load)")
r = requests.post(
    f"{API}/index",
    json={
        "doc_id": doc_id,
        "chunks": chunks,
        "metadata": {"department": "HR", "type": "policy"},
    },
    timeout=TIMEOUT,
)

if r.status_code == 200:
    print(f"✓ Success: {r.json()}")
else:
    print(f"✗ Error: {r.status_code} - {r.text}")
