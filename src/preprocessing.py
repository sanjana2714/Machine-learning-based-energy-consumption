import pandas as pd
from sklearn.preprocessing import MinMaxScaler, StandardScaler
from sklearn.model_selection import train_test_split
import numpy as np

class DataPreprocessor:
    def __init__(self, scaling_method='minmax', column_mapping=None):
        self.scaling_method = scaling_method
        self.scaler = MinMaxScaler() if scaling_method == 'minmax' else StandardScaler()
        self.feature_columns = []
        self.target_column = 'energy_consumption'
        # Default mapping for our synthetic data
        self.column_mapping = column_mapping or {
            'timestamp': 'timestamp',
            'energy_consumption': 'energy_consumption',
            'temperature': 'temperature',
            'humidity': 'humidity',
            'wind_speed': 'wind_speed'
        }

    def handle_missing_values(self, df):
        """Simple interpolation for missing values in time-series."""
        return df.interpolate(method='linear').fillna(method='bfill').fillna(method='ffill')

    def create_features(self, df):
        """Feature engineering for time-series forecasting."""
        df = df.copy()
        
        # Rename columns based on mapping if provided
        df = df.rename(columns={v: k for k, v in self.column_mapping.items() if k != v})
        
        df['timestamp'] = pd.to_datetime(df['timestamp'])
        df.set_index('timestamp', inplace=True)
        
        # Ensure numeric types
        for col in ['temperature', 'humidity', 'wind_speed', 'energy_consumption']:
            if col in df.columns:
                df[col] = pd.to_numeric(df[col], errors='coerce')
        
        # Time-based features
        df['day_of_week'] = df.index.dayofweek
        df['day_of_month'] = df.index.day
        df['month'] = df.index.month
        df['is_weekend'] = df.index.dayofweek.isin([5, 6]).astype(int)
        
        # Lag features (days)
        for lag in [1, 7, 30]: # 1 day, 1 week, 1 month
            df[f'lag_{lag}'] = df[self.target_column].shift(lag)
            
        # Rolling averages
        for window in [7, 30]:
            df[f'rolling_mean_{window}'] = df[self.target_column].rolling(window=window).mean()
            df[f'rolling_std_{window}'] = df[self.target_column].rolling(window=window).std()
            
        # Drop rows with NaN from lags/rolling
        df.dropna(inplace=True)
        return df

    def fit_transform(self, df):
        df = self.create_features(df)
        self.feature_columns = [col for col in df.columns if col != self.target_column]
        
        df[self.feature_columns] = self.scaler.fit_transform(df[self.feature_columns])
        return df

    def transform(self, df):
        df = self.create_features(df)
        df[self.feature_columns] = self.scaler.transform(df[self.feature_columns])
        return df

def load_data(file_path):
    return pd.read_csv(file_path)

if __name__ == "__main__":
    # Test preprocessing withMerged AP Data
    raw_data = load_data('data/external/ap_merged_data.csv')
    preprocessor = DataPreprocessor()
    processed_data = preprocessor.fit_transform(raw_data)
    print("Processed data shape:", processed_data.shape)
    processed_data.to_csv('data/processed_energy_data.csv')
    print("Processed data saved to data/processed_energy_data.csv")
