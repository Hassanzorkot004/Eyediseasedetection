# models.py
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime

SQLALCHEMY_DATABASE_URL = "sqlite:///./database.db"  # SQLite dans le répertoire courant

engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    file_name = Column(String, index=True)  # Changed from image_name
    class_name = Column(String)              # Changed from prediction
    confidence = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)  # Changed from date

# Créer la base de données et la table si elles n'existent pas
Base.metadata.create_all(bind=engine)