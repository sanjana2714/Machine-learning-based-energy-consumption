import pandas as pd
import numpy as np
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, Dataset
from sklearn.preprocessing import MinMaxScaler
from src.dl_models import LSTMForecaster
import joblib
import os

class TimeSeriesDataset(Dataset):
    def __init__(self, X, y):
        self.X = torch.tensor(X, dtype=torch.float32)
        self.y = torch.tensor(y, dtype=torch.float32)

    def __len__(self):
        return len(self.X)

    def __getitem__(self, idx):
        return self.X[idx], self.y[idx]

def create_sequences(data, target, seq_length):
    xs = []
    ys = []
    for i in range(len(data) - seq_length):
        x = data[i:(i + seq_length)]
        y = target[i + seq_length]
        xs.append(x)
        ys.append(y)
    return np.array(xs), np.array(ys)

def train_lstm():
    # Load processed data
    df = pd.read_csv('data/processed_energy_data.csv')
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    df.set_index('timestamp', inplace=True)
    
    # Select features (same as ML models but excluding the target)
    target_col = 'energy_consumption'
    features = df.drop(target_col, axis=1).columns.tolist()
    
    # Scale data (StandardScaler is often better for LSTM, but let's stick to MinMaxScaler for consistency)
    scaler_x = MinMaxScaler()
    scaler_y = MinMaxScaler()
    
    X_scaled = scaler_x.fit_transform(df[features])
    y_scaled = scaler_y.fit_transform(df[[target_col]])
    
    # Create sequences (e.g., use last 14 days to predict next day)
    seq_length = 14
    X_seq, y_seq = create_sequences(X_scaled, y_scaled, seq_length)
    
    # Split data (80% train, 20% test)
    split = int(0.8 * len(X_seq))
    X_train, X_test = X_seq[:split], X_seq[split:]
    y_train, y_test = y_seq[:split], y_seq[split:]
    
    # DataLoaders
    train_ds = TimeSeriesDataset(X_train, y_train)
    test_ds = TimeSeriesDataset(X_test, y_test)
    
    train_loader = DataLoader(train_ds, batch_size=32, shuffle=True)
    test_loader = DataLoader(test_ds, batch_size=32, shuffle=False)
    
    # Model parameters
    input_dim = len(features)
    hidden_dim = 64
    num_layers = 2
    output_dim = 1
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    
    model = LSTMForecaster(input_dim, hidden_dim, num_layers, output_dim).to(device)
    criterion = nn.MSELoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
    
    # Train
    print(f"Starting LSTM training on {device}...")
    num_epochs = 50
    for epoch in range(num_epochs):
        model.train()
        train_loss = 0
        for x_batch, y_batch in train_loader:
            x_batch, y_batch = x_batch.to(device), y_batch.to(device)
            optimizer.zero_grad()
            outputs = model(x_batch)
            loss = criterion(outputs, y_batch)
            loss.backward()
            optimizer.step()
            train_loss += loss.item()
        
        if (epoch+1) % 10 == 0:
            print(f"Epoch {epoch+1}/{num_epochs}, Loss: {train_loss/len(train_loader):.6f}")
            
    # Save model and scalers
    os.makedirs('models', exist_ok=True)
    torch.save(model.state_dict(), 'models/lstm_model.pth')
    joblib.dump(scaler_x, 'models/lstm_scaler_x.joblib')
    joblib.dump(scaler_y, 'models/lstm_scaler_y.joblib')
    
    # Save hyperparams for dashboard loading
    hyperparams = {
        'input_dim': input_dim,
        'hidden_dim': hidden_dim,
        'num_layers': num_layers,
        'output_dim': output_dim,
        'seq_length': seq_length,
        'features': features
    }
    joblib.dump(hyperparams, 'models/lstm_params.joblib')
    print("LSTM Model and Scalers saved successfully.")

if __name__ == "__main__":
    train_lstm()
