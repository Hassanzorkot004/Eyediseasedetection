from fastapi import FastAPI, File, UploadFile, Depends
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model
import numpy as np
from PIL import Image
from pathlib import Path
import shutil
import uuid
from fastapi.staticfiles import StaticFiles
from app.database import SessionLocal, Prediction, Base

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create uploads directory if it doesn't exist
BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

# Mount static files to serve images
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

# Load model
model = load_model("C:/Users/hassa/eye-disease-detection/backend/app/models/eye_disease_cnn.h5")


# List of classes
classes = ["Cataract", "Glaucoma", "Normal", "Retinopathy"]

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/predict")
async def predict(file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        # Generate unique filename
        file_extension = Path(file.filename).suffix
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = UPLOAD_DIR / unique_filename
        
        # Save the uploaded file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Read and process image for prediction
        img = Image.open(file_path).convert("RGB")
        img_resized = img.resize((224, 224))
        img_array = np.array(img_resized) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        # Prediction
        preds = model.predict(img_array)
        class_idx = np.argmax(preds[0])
        class_name = classes[class_idx]
        confidence = float(np.max(preds[0]))

        # Save to database with the saved filename
        db_prediction = Prediction(
            class_name=class_name,
            confidence=confidence,
            file_name=unique_filename  # Save the unique filename
        )
        db.add(db_prediction)
        db.commit()
        db.refresh(db_prediction)

        return {
            "prediction": class_name, 
            "confidence": confidence,
            "id": db_prediction.id,
            "image_url": f"/uploads/{unique_filename}"
        }

    except Exception as e:
        return {"error": str(e), "message": "Erreur lors de la prédiction."}


@app.get("/history")
async def get_history(db: Session = Depends(get_db)):
    predictions = db.query(Prediction).order_by(Prediction.id.desc()).all()
    return [
        {
            "id": p.id,
            "file_name": p.file_name,
            "class_name": p.class_name,
            "confidence": p.confidence,
            "created_at": p.created_at.isoformat() if p.created_at else None,
            "image_url": f"/uploads/{p.file_name}"  # Add image URL
        }
        for p in predictions
    ]

@app.get("/")
async def root():
    return {"message": "Eye Disease Detection API is running"}



# Ajouter cette route après les autres routes

@app.delete("/history/{prediction_id}")
async def delete_prediction(prediction_id: int, db: Session = Depends(get_db)):
    try:
        # Find the prediction
        prediction = db.query(Prediction).filter(Prediction.id == prediction_id).first()
        
        if not prediction:
            return {"error": "Prediction not found"}, 404
        
        # Delete the image file if it exists
        if prediction.file_name:
            file_path = UPLOAD_DIR / prediction.file_name
            if file_path.exists():
                file_path.unlink()
        
        # Delete from database
        db.delete(prediction)
        db.commit()
        
        return {"message": "Prediction deleted successfully", "id": prediction_id}
    
    except Exception as e:
        return {"error": str(e), "message": "Erreur lors de la suppression."}