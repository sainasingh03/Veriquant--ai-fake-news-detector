"""
Training script for fake news detection model

This script trains a baseline TF-IDF + LogisticRegression model
for detecting fake news using text features.
"""

import pickle
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
import os

# Sample training data (in production, use a real dataset like LIAR, FakeNewsNet, etc.)
SAMPLE_DATA = [
    # Verified news
    ("NASA announces successful Mars rover landing with HD images from surface", "verified"),
    ("Federal Reserve raises interest rates by 0.25% following inflation data", "verified"),
    ("Scientists discover new species of deep-sea fish in Pacific Ocean", "verified"),
    ("Olympic committee confirms 2028 games to be held in Los Angeles", "verified"),
    ("Supreme Court upholds previous ruling in landmark civil rights case", "verified"),
    # Disputed/fake news
    ("BREAKING: Secret government microchips found in vaccines!!!", "disputed"),
    ("SHOCKING: 5G towers proven to cause cancer, doctors confirm!", "disputed"),
    ("EXPOSED: Moon landing was filmed in Hollywood studio, insider reveals", "disputed"),
    ("Celebrity XYZ died in tragic accident - SHARE before deleted!", "disputed"),
    ("Ancient aliens built pyramids, new evidence PROVES it!!!", "disputed"),
    # Unverified
    ("Local man claims to have seen UFO last night", "unverified"),
    ("Anonymous source suggests major policy change coming soon", "unverified"),
    ("Unconfirmed reports of new archaeological discovery", "unverified"),
    # Mixed
    ("Study shows potential link between diet and health, but more research needed", "mixed"),
    ("Official confirms meeting occurred, but details remain unclear", "mixed"),
]

# Expand dataset with variations
def expand_dataset(data, num_variations=10):
    """Expand dataset with slight variations for better training"""
    expanded = []
    
    for text, label in data:
        expanded.append((text, label))
        
        # Add variations
        for _ in range(num_variations):
            # Simple variations (in production, use better augmentation)
            words = text.split()
            if len(words) > 5:
                # Randomly remove some words
                variation = " ".join(words[:int(len(words)*0.8)])
                expanded.append((variation, label))
    
    return expanded

def train_model():
    """Train the fake news detection model"""
    print("=" * 50)
    print("VERIQUANT ML Model Training")
    print("=" * 50)
    
    # Expand dataset
    print("\n📊 Preparing training data...")
    expanded_data = expand_dataset(SAMPLE_DATA, num_variations=20)
    texts, labels = zip(*expanded_data)
    
    # Convert labels to numeric
    label_map = {"verified": 0, "disputed": 1, "unverified": 2, "mixed": 3}
    y = np.array([label_map[label] for label in labels])
    
    print(f"   Total samples: {len(texts)}")
    print(f"   Label distribution:")
    for label, count in zip(*np.unique(y, return_counts=True)):
        label_name = [k for k, v in label_map.items() if v == label][0]
        print(f"      {label_name}: {count}")
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        texts, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Create TF-IDF vectorizer
    print("\n🔤 Creating TF-IDF vectorizer...")
    vectorizer = TfidfVectorizer(
        max_features=5000,
        ngram_range=(1, 2),
        min_df=2,
        max_df=0.8,
        stop_words='english'
    )
    
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)
    
    print(f"   Vocabulary size: {len(vectorizer.vocabulary_)}")
    
    # Train model
    print("\n🤖 Training Logistic Regression model...")
    model = LogisticRegression(
        max_iter=1000,
        C=1.0,
        class_weight='balanced',
        random_state=42
    )
    
    model.fit(X_train_vec, y_train)
    
    # Evaluate
    print("\n📈 Evaluating model performance...")
    y_pred = model.predict(X_test_vec)
    
    accuracy = accuracy_score(y_test, y_pred)
    print(f"\n   Test Accuracy: {accuracy:.2%}")
    
    print("\n   Classification Report:")
    target_names = ["verified", "disputed", "unverified", "mixed"]
    print(classification_report(y_test, y_pred, target_names=target_names, zero_division=0))
    
    print("\n   Confusion Matrix:")
    cm = confusion_matrix(y_test, y_pred)
    print("   ", " ".join([f"{name:12}" for name in target_names]))
    for i, row in enumerate(cm):
        print(f"   {target_names[i]:12}", " ".join([f"{val:12}" for val in row]))
    
    # Save model
    print("\n💾 Saving model...")
    os.makedirs("models", exist_ok=True)
    
    with open("models/model.pkl", "wb") as f:
        pickle.dump(model, f)
    
    with open("models/vectorizer.pkl", "wb") as f:
        pickle.dump(vectorizer, f)
    
    print("   ✓ Model saved to models/model.pkl")
    print("   ✓ Vectorizer saved to models/vectorizer.pkl")
    
    # Test predictions
    print("\n🧪 Testing sample predictions...")
    test_samples = [
        "NASA confirms new discovery on Mars",
        "BREAKING: Government hiding aliens!!!",
        "Local official makes statement about policy",
    ]
    
    for sample in test_samples:
        X_sample = vectorizer.transform([sample])
        pred = model.predict(X_sample)[0]
        proba = model.predict_proba(X_sample)[0]
        pred_label = target_names[pred]
        confidence = proba[pred]
        
        print(f"\n   Text: '{sample}'")
        print(f"   Prediction: {pred_label} (confidence: {confidence:.2%})")
    
    print("\n" + "=" * 50)
    print("Training completed successfully!")
    print("=" * 50)

if __name__ == "__main__":
    train_model()
