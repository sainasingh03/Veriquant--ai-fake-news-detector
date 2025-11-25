from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import pickle
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import os

app = FastAPI(title="VERIQUANT ML Service", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and vectorizer (or use mock if not trained yet)
MODEL_PATH = os.getenv("MODEL_PATH", "./models")
try:
    with open(f"{MODEL_PATH}/model.pkl", "rb") as f:
        model = pickle.load(f)
    with open(f"{MODEL_PATH}/vectorizer.pkl", "rb") as f:
        vectorizer = pickle.load(f)
    MODEL_LOADED = True
except FileNotFoundError:
    MODEL_LOADED = False
    print("Warning: Model files not found. Using mock predictions.")

# Request/Response models
class TextAnalysisRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    verdict: str  # "verified", "disputed", "unverified", "mixed"
    confidence: float
    features: dict
    explanation: str
    key_findings: List[str]

# Mock features for demonstration
def extract_mock_features(text: str) -> dict:
    """Extract basic text features"""
    words = text.split()
    return {
        "word_count": len(words),
        "avg_word_length": np.mean([len(word) for word in words]) if words else 0,
        "uppercase_ratio": sum(1 for c in text if c.isupper()) / len(text) if text else 0,
        "exclamation_count": text.count("!"),
        "question_count": text.count("?"),
        "has_urls": "http" in text.lower() or "www" in text.lower(),
        "sensational_words": sum(1 for word in ["shocking", "breaking", "unbelievable", "secret", "exposed"] 
                                  if word in text.lower()),
    }

def generate_mock_prediction(text: str) -> AnalysisResponse:
    """Generate mock prediction for demonstration"""
    features = extract_mock_features(text)
    
    # Simple heuristic-based prediction
    sensational_score = (
        features["exclamation_count"] * 0.1 +
        features["uppercase_ratio"] * 0.3 +
        features["sensational_words"] * 0.2
    )
    
    # Determine verdict based on heuristics
    if sensational_score > 0.5:
        verdict = "disputed"
        confidence = min(0.7 + sensational_score * 0.2, 0.95)
        explanation = "High use of sensational language and formatting suggests potential misinformation."
    elif features["has_urls"] and features["word_count"] > 100:
        verdict = "mixed"
        confidence = 0.65
        explanation = "Content contains references and substantial text, requiring additional verification."
    elif features["word_count"] < 20:
        verdict = "unverified"
        confidence = 0.58
        explanation = "Insufficient content for reliable verification."
    else:
        verdict = "verified"
        confidence = 0.75
        explanation = "Content structure and language patterns suggest credible information."
    
    key_findings = [
        f"Text contains {features['word_count']} words",
        f"Detected {features['sensational_words']} sensational keywords",
        f"Uppercase ratio: {features['uppercase_ratio']:.1%}",
    ]
    
    if features["has_urls"]:
        key_findings.append("Contains URL references")
    
    return AnalysisResponse(
        verdict=verdict,
        confidence=round(confidence, 2),
        features=features,
        explanation=explanation,
        key_findings=key_findings
    )

def generate_ml_prediction(text: str) -> AnalysisResponse:
    """Generate prediction using trained ML model"""
    # Vectorize text
    X = vectorizer.transform([text])
    
    # Get prediction and probability
    prediction = model.predict(X)[0]
    probabilities = model.predict_proba(X)[0]
    
    # Map prediction to verdict
    verdict_map = {0: "verified", 1: "disputed", 2: "unverified", 3: "mixed"}
    verdict = verdict_map.get(prediction, "unverified")
    confidence = float(max(probabilities))
    
    # Extract features
    features = extract_mock_features(text)
    
    # Generate explanation
    explanations = {
        "verified": "ML model indicates high likelihood of factual accuracy based on linguistic patterns.",
        "disputed": "ML model detected patterns commonly associated with misinformation.",
        "unverified": "ML model could not confidently verify the content. Additional sources recommended.",
        "mixed": "ML model found both credible and questionable elements in the content.",
    }
    
    key_findings = [
        f"ML confidence: {confidence * 100:.1f}%",
        f"Text length: {features['word_count']} words",
        f"Sensational language detected: {features['sensational_words']} keywords",
    ]
    
    return AnalysisResponse(
        verdict=verdict,
        confidence=round(confidence, 2),
        features=features,
        explanation=explanations[verdict],
        key_findings=key_findings
    )

@app.get("/")
def read_root():
    return {
        "service": "VERIQUANT ML Service",
        "version": "1.0.0",
        "status": "operational",
        "model_loaded": MODEL_LOADED
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "model_loaded": MODEL_LOADED}

@app.post("/analyze", response_model=AnalysisResponse)
def analyze_text(request: TextAnalysisRequest):
    """
    Analyze text content for fake news detection
    
    Returns verdict, confidence score, extracted features, and explanation
    """
    if not request.text or len(request.text.strip()) < 10:
        raise HTTPException(status_code=400, detail="Text must be at least 10 characters long")
    
    try:
        if MODEL_LOADED:
            result = generate_ml_prediction(request.text)
        else:
            result = generate_mock_prediction(request.text)
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.post("/batch-analyze", response_model=List[AnalysisResponse])
def batch_analyze_text(texts: List[str]):
    """
    Analyze multiple texts in batch
    """
    if not texts or len(texts) > 100:
        raise HTTPException(status_code=400, detail="Provide 1-100 texts for batch analysis")
    
    results = []
    for text in texts:
        if len(text.strip()) >= 10:
            try:
                if MODEL_LOADED:
                    result = generate_ml_prediction(text)
                else:
                    result = generate_mock_prediction(text)
                results.append(result)
            except Exception:
                # Skip failed analyses
                continue
    
    return results

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
