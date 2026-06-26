# ⚡ Machine Learning Based Energy Consumption Forecasting in Smart Grids

This project implements an end-to-end intelligent forecasting system for short-to-medium term electricity demand in Indian smart grids, specifically focused on **Andhra Pradesh**.

## Features
- **Real-World Indian Data**: Uses historical demand and meteorological data (Temperature, Wind, etc.) from Indian states.
- **Robust Preprocessing**: Automated merging of energy and weather features with daily temporal resolution.
- **Advanced Modeling**: Comparative analysis between Linear Regression, Random Forest, and XGBoost.
- **API Serving**: FastAPI endpoints for served model predictions.
- **Interactive Dashboard**: Modern Streamlit UI for trend analysis and historical evaluation.

## Project Structure
- `api/`: FastAPI backend implementation.
- `dashboard/`: Streamlit interactive UI.
- `data/external/`: Source datasets (Andhra Pradesh specific).
- `models/`: Trained model binaries (`.joblib`).
- `src/`: Core pipeline logic.
- `notebooks/eda_plots/`: Visualizations of Indian energy trends.

---

## 🛠️ Step-by-Step Installation & Usage

### 1. Environment Setup
Clone the repository and install the required dependencies:

**Backend Dependencies:**
```bash
pip install -r requirements.txt
```


### 2. Prepare the Dataset
Merge the energy demand and weather data to create the training file:
```bash
python -c "import pandas as pd; energy_df = pd.read_csv('data/external/india_daily_energy_met.csv'); weather_df = pd.read_csv('data/external/andhra_pradesh_energy.csv'); energy_df['Date'] = pd.to_datetime(energy_df['Date']); weather_df['date'] = pd.to_datetime(weather_df['date']); ap_energy = energy_df[['Date', 'Andhra Pradesh']].rename(columns={'Date': 'timestamp', 'Andhra Pradesh': 'energy_consumption'}); weather_df = weather_df.rename(columns={'date': 'timestamp', '2m_temperature_mean': 'temperature', 'total_cloud_cover_mean': 'humidity', '10m_u_component_of_wind_mean': 'wind_speed'}); merged_df = pd.merge(ap_energy, weather_df, on='timestamp'); merged_df.to_csv('data/external/ap_merged_data.csv', index=False); print('Merged data successfully saved.')"
```

### 3. Preprocessing & Feature Engineering
Transform the raw data into a format suitable for machine learning:
```bash
python src/preprocessing.py
```

### 4. Model Training
Train the forecasting models (Linear Regression, Random Forest, XGBoost, MLP):
```bash
python src/models.py
```

### **🚀 Running the Application**

#### **1. Start the Backend (API)**
Run the FastAPI server to serve predictions and historical data:
```powershell
python -m uvicorn api.main:app --reload
```
- API Documentation (Swagger): `http://127.0.0.1:8000/docs`
- Root Endpoint: `http://127.0.0.1:8000/`

#### **2. Start the Frontend (React)**
Start the Vite development server for the interactive dashboard:

**Frontend Dependencies:*
```powershell
cd frontend
npm install
npm run dev
```
- Dashboad URL: `http://localhost:5173`

---

### **🧠 Key Features**
- **Multiple ML Models**: Compare predictions from LR, Random Forest, XGBoost, and MLP.
- **Interactive Simulation**: Adjust temperature and other parameters to see real-time demand predictions.
- **Historical Analysis**: Visualize past energy consumption patterns alongside model forecasts.
- **Modern UI**: Clean, responsive interface built with Tailwind CSS.

#### **🛠 Troubleshooting**
- **ModuleNotFoundError**: Ensure you are using the correct Python interpreter (recommend using a virtual environment).
- **Frontend Connection Error**: Ensure the backend is running on port 8000 before starting the frontend.
- **Missing Data**: Ensure you have run the data preparation and preprocessing steps in order.
