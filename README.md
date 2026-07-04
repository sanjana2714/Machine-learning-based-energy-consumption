# Smart Grid Energy Consumption Forecasting

An end-to-end Machine Learning based electricity demand forecasting system designed for smart grids, focusing on historical telemetry and weather data.

---

## 📌 Project Overview
Forecasting electricity demand is critical for smart grid operations, load balancing, and preventing power outages. This repository contains the complete pipeline:
*   **Data Engineering**: Merges regional Indian grid consumption datasets with weather metrics.
*   **Machine Learning**: Trains and evaluates multiple regression models (Linear Regression, Random Forest, XGBoost, Multi-Layer Perceptron).
*   **Backend API**: A FastAPI server serving predictions and historical telemetry.
*   **Frontend Dashboard**: A modern React + Vite dashboard displaying interactive forecasts, model comparisons, and parameter simulations.

---

## 📁 Repository Structure
```text
├── api/                  # FastAPI backend server
├── dashboard/            # Streamlit dashboard implementation
├── data/                 # Raw and processed datasets
├── frontend/             # React + Vite dashboard UI
├── models/               # Serialized trained model binaries (.joblib)
├── src/                  # Python pipeline (EDA, preprocessing, training)
├── requirements.txt      # Python dependencies
└── package.json          # Node.js dependencies
```

---

## 🚀 Step-by-Step Setup

### 1. Backend Setup & Data Pipeline
Ensure you have Python 3.10+ installed.

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
2. **Execute Preprocessing**:
   Generates features (lags, rolling averages, scaling) from raw telemetry:
   ```bash
   python src/preprocessing.py
   ```
3. **Train Forecasting Models**:
   Trains and saves Linear Regression, Random Forest, XGBoost, and MLP models:
   ```bash
   python src/models.py
   ```
4. **Start the FastAPI server**:
   ```bash
   python -m uvicorn api.main:app --reload
   ```
   Access API documentation at `http://127.0.0.1:8000/docs`.

### 2. Frontend Dashboard Setup
Ensure you have Node.js installed.

1. **Navigate to the frontend**:
   ```bash
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 📊 Model Comparison & Results
Evaluation metrics (Mean Absolute Error, Root Mean Squared Error, R², Mean Absolute Percentage Error) generated on the test split:

| Model | MAE (kW) | RMSE (kW) | R² Score | MAPE (%) |
| :--- | :--- | :--- | :--- | :--- |
| **Linear Regression** | **4.5584** | **6.1231** | **0.9244** | **2.26%** |
| **Multi-Layer Perceptron** | 5.0342 | 6.5245 | 0.9142 | 2.48% |
| **Random Forest** | 5.1755 | 6.7837 | 0.9072 | 2.58% |
| **XGBoost** | 5.4023 | 7.3980 | 0.8897 | 2.70% |

---

## 🛠️ Tech Stack
*   **Data & Modeling**: Python, Pandas, Scikit-Learn, XGBoost, PyTorch, Joblib
*   **Backend API**: FastAPI, Uvicorn, Pydantic
*   **Frontend Dashboard**: React, Vite, Chart.js, Tailwind CSS
