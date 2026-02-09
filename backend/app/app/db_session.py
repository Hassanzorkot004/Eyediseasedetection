# db_session.py
from sqlalchemy.orm import Session
from backend.app.app.database import Prediction

def save_prediction(db: Session, image_name: str, prediction: str, confidence: float):
    db_prediction = Prediction(
        image_name=image_name,
        prediction=prediction,
        confidence=confidence
    )
    db.add(db_prediction)
    db.commit()
    db.refresh(db_prediction)
    return db_prediction

def get_history(db: Session, skip: int = 0, limit: int = 10):
    return db.query(Prediction).offset(skip).limit(limit).all()
