import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from sklearn.linear_model import LinearRegression
from sklearn.neural_network import MLPRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import os

class ModelPipeline:
    def __init__(self, model_type='rf'):
        self.model_type = model_type
        self.models = {
            'lr': LinearRegression(),
            'rf': RandomForestRegressor(n_estimators=100, random_state=42),
            'xgboost': XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=5, random_state=42),
            'mlp': MLPRegressor(hidden_layer_sizes=(100, 50), max_iter=500, random_state=42)
        }
        if model_type not in self.models:
            raise ValueError(f"Unsupported model type: {model_type}. Choose from {list(self.models.keys())}")
        self.model = self.models[model_type]

    def train(self, X_train, y_train):
        self.model.fit(X_train, y_train)

    def evaluate(self, X_test, y_test):
        predictions = self.model.predict(X_test)
        mae = mean_absolute_error(y_test, predictions)
        rmse = np.sqrt(mean_squared_error(y_test, predictions))
        r2 = r2_score(y_test, predictions)
        mape = np.mean(np.abs((y_test - predictions) / y_test)) * 100
        return {"MAE": mae, "RMSE": rmse, "R2": r2, "MAPE": mape}

    def save(self, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        joblib.dump(self.model, path)
        print(f"Model saved to {path}")

def prepare_split(file_path='data/processed_energy_data.csv'):
    df: pd.DataFrame = pd.read_csv(file_path, index_col='timestamp')
    X: pd.DataFrame = df.drop('energy_consumption', axis=1)
    y: pd.Series = df['energy_consumption']
    
    # Time-series split (no shuffling)
    split_idx = int(len(df) * 0.8)
    X_train, X_test = X.iloc[:split_idx], X.iloc[split_idx:]
    y_train, y_test = y.iloc[:split_idx], y.iloc[split_idx:]
    
    return X_train, X_test, y_train, y_test

if __name__ == "__main__":
    X_train, X_test, y_train, y_test = prepare_split()
    
    models = ['lr', 'rf', 'xgboost', 'mlp']
    results = {}
    
    for m in models:
        print(f"Training {m} model...")
        pipeline = ModelPipeline(model_type=m)
        pipeline.train(X_train, y_train)
        metrics = pipeline.evaluate(X_test, y_test)
        results[m] = metrics
        pipeline.save(f'models/{m}_model.joblib')
        
    for m, metrics in results.items():
        print(f"\nResults for {m}:")
        for k, v in metrics.items():
            print(f"  {k}: {v:.4f}")
