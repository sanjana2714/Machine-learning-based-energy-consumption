from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import joblib
import pandas as pd
import numpy as np
from pydantic import BaseModel
from typing import List, Dict
import os

app = FastAPI(title="Energy Consumption Forecasting API")

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models and data
MODELS_DIR = "models"
DATA_PATH = "data/processed_energy_data.csv"
RAW_DATA_PATH = "data/external/ap_merged_data.csv"

models = {
    "lr": joblib.load(os.path.join(MODELS_DIR, "lr_model.joblib")),
    "rf": joblib.load(os.path.join(MODELS_DIR, "rf_model.joblib")),
    "xgboost": joblib.load(os.path.join(MODELS_DIR, "xgboost_model.joblib")),
    "mlp": joblib.load(os.path.join(MODELS_DIR, "mlp_model.joblib"))
}

# Load the processed data for historical reference
df = pd.read_csv(DATA_PATH)
df['timestamp'] = pd.to_datetime(df['timestamp'])

class PredictionInput(BaseModel):
    temperature: float
    humidity: float
    wind_speed: float
    day_of_week: int
    day_of_month: int
    month: int
    is_weekend: int
    lag_1: float
    lag_7: float
    lag_30: float
    rolling_mean_7: float
    rolling_std_7: float
    rolling_mean_30: float
    rolling_std_30: float

@app.get("/")
def read_root():
    return {"message": "Energy Forecasting API Operational"}

@app.get("/api/historical")
def get_historical(limit: int = 100):
    """Returns historical raw energy data for charts."""
    # Handle NaN values to avoid JSON serialization errors
    raw_df = pd.read_csv(RAW_DATA_PATH).tail(limit).fillna(0)
    return raw_df.to_dict(orient='records')

@app.get("/api/forecast/test-set")
def get_test_set_forecast(model_type: str = "lr"):
    """Returns actual vs predicted values for the test set (last 20% of data)."""
    if model_type not in models:
        raise HTTPException(status_code=400, detail="Invalid model type")
    
    split_idx = int(len(df) * 0.8)
    test_df = df.iloc[split_idx:].copy()
    X_test = test_df.drop(['energy_consumption', 'timestamp'], axis=1)
    
    predictions = models[model_type].predict(X_test)
    test_df['predicted'] = predictions
    
    # Return last 90 days of test set for clarity
    result = test_df.tail(90)[['timestamp', 'energy_consumption', 'predicted']].fillna(0)
    result['timestamp'] = result['timestamp'].dt.strftime('%Y-%m-%d')
    return result.to_dict(orient='records')

@app.post("/api/predict/{model_type}")
def predict(model_type: str, input_data: Dict[str, float]):
    if model_type not in models:
        raise HTTPException(status_code=400, detail="Invalid model type")
    
    # Get all required feature columns
    X_cols = df.drop(['energy_consumption', 'timestamp'], axis=1).columns.tolist()
    
    # Start with the latest data point as a base (for context features not in input)
    latest_record = df.iloc[-1].drop(['energy_consumption', 'timestamp']).to_dict()
    
    # Normalization helper (models expect 0-1 range for many features)
    ranges = {
        'temperature': (294.0, 310.0),
        'wind_speed': (-5.0, 10.0),
        'humidity': (0.0, 1.0)
    }

    # Merge with user provided inputs and normalize
    for key, value in input_data.items():
        if key in latest_record:
            if key in ranges:
                low, high = ranges[key]
                latest_record[key] = max(0.0, min(1.0, (value - low) / (high - low)))
            else:
                latest_record[key] = value
            
    # Create DataFrame with correct column order
    data = pd.DataFrame([latest_record])[X_cols]
    
    prediction = models[model_type].predict(data)[0]
    return {
        "model": model_type, 
        "predicted": float(prediction),
        "timestamp": pd.Timestamp.now().strftime('%Y-%m-%d')
    }

@app.get("/api/stats")
def get_stats():
    """Returns latest context and historical bounds."""
    # Ensure no NaN values in the latest row
    latest_row = df.iloc[-1].fillna(0).to_dict()
    latest_row['timestamp'] = str(latest_row['timestamp'])
    
    return {
        "latest": latest_row,
        "bounds": {
            "min": float(df['energy_consumption'].min()) or 0.0,
            "max": float(df['energy_consumption'].max()) or 0.0,
            "avg": float(df['energy_consumption'].mean()) or 0.0
        }
    }

# Serve static files from frontend directory
if os.path.exists("frontend"):
    app.mount("/dashboard", StaticFiles(directory="frontend", html=True), name="frontend")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
