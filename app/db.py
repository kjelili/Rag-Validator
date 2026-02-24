from sqlalchemy import create_engine, Column, Integer, Float, String, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime
from app.config import SQLITE_PATH

Base = declarative_base()
engine = create_engine(f"sqlite:///{SQLITE_PATH}", echo=False)
SessionLocal = sessionmaker(bind=engine)

class ValidationRun(Base):
    __tablename__ = "validation_runs"
    id = Column(Integer, primary_key=True)
    answer = Column(Text)
    grounding_score = Column(Float)
    action = Column(String(16))
    risk_level = Column(String(16))
    claims_json = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

def init_db():
    Base.metadata.create_all(engine)

def log_run(req, resp):
    import json
    with SessionLocal() as s:
        row = ValidationRun(
            answer=req.answer,
            grounding_score=resp.grounding_score,
            action=resp.action,
            risk_level=resp.risk_level,
            claims_json=json.dumps([c.model_dump() for c in resp.claims]),
        )
        s.add(row)
        s.commit()
