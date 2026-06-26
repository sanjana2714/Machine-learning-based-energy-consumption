import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import joblib
import os
from datetime import datetime

st.set_page_config(page_title="Smart Grid Energy Forecasting", layout="wide")

st.title("⚡ Machine Learning Based Energy Consumption Forecasting")
st.markdown("This dashboard displays energy consumption trends and allows for real-time forecasting using trained ML models.")

# Model name mapping
MODEL_MAP = {
    "Linear Regression": "lr",
    "Random Forest": "rf",
    "XGBoost": "xgboost",
    "Neural Network (MLP)": "mlp"
}

# Load Data
@st.cache_data
def load_data():
    raw = pd.read_csv('data/external/ap_merged_data.csv')
    processed = pd.read_csv('data/processed_energy_data.csv')
    raw['timestamp'] = pd.to_datetime(raw['timestamp'])
    processed['timestamp'] = pd.to_datetime(processed['timestamp'])
    return raw, processed

raw_df, processed_df = load_data()
# Explicitly type hint for IDE support
raw_df: pd.DataFrame = raw_df
processed_df: pd.DataFrame = processed_df

# Sidebar
st.sidebar.header("Navigation")
page = st.sidebar.radio("Go to", ["Overview & EDA", "Forecasting", "Interactive Prediction"])

if page == "Overview & EDA":
    st.header("📊 Andhra Pradesh Energy - Overview & Historical Trends")
    
    col1, col2 = st.columns(2)
    with col1:
        st.subheader("Energy Consumption Over Time")
        fig = px.line(raw_df, x='timestamp', y='energy_consumption', title="Historical Load (Daily GWh)")
        st.plotly_chart(fig, use_container_width=True)
        
    with col2:
        st.subheader("Correlation Heatmap")
        fig = px.imshow(raw_df.corr(), color_continuous_scale='RdBu_r')
        st.plotly_chart(fig, use_container_width=True)

    st.subheader("Seasonal & Weekly Patterns")
    col3, col4 = st.columns(2)
    with col3:
        raw_df['day_of_week'] = raw_df['timestamp'].dt.dayofweek
        weekly_avg = raw_df.groupby('day_of_week')['energy_consumption'].mean().reset_index()
        fig = px.bar(weekly_avg, x='day_of_week', y='energy_consumption', title="Average Weekly Load Profile")
        fig.update_xaxes(tickvals=list(range(7)), ticktext=['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
        st.plotly_chart(fig, use_container_width=True)
    with col4:
        raw_df['month'] = raw_df['timestamp'].dt.month
        monthly_avg = raw_df.groupby('month')['energy_consumption'].mean().reset_index()
        fig = px.line(monthly_avg, x='month', y='energy_consumption', title="Average Monthly Load Profile", markers=True)
        st.plotly_chart(fig, use_container_width=True)

elif page == "Forecasting":
    st.header("🔮 Energy Demand Forecasting")
    
    selected_name = st.selectbox("Select Model", list(MODEL_MAP.keys()))
    model_choice = MODEL_MAP[selected_name]
    model_path = f"models/{model_choice}_model.joblib"
    model = joblib.load(model_path)
    
    st.write(f"Showing predictions using **{selected_name}**.")
    
    # Simple forecast visualization: Actual vs Predicted on Test Set
    split_idx = int(len(processed_df) * 0.8)
    # Time-series split (no shuffling)
    test_df: pd.DataFrame = processed_df.iloc[split_idx:].copy()
    X_test: pd.DataFrame = test_df.drop('energy_consumption', axis=1).drop('timestamp', axis=1)
    y_test: pd.Series = test_df['energy_consumption']
    
    predictions = model.predict(X_test)
    test_df['predicted'] = predictions
    
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=test_df['timestamp'].tail(90), y=test_df['energy_consumption'].tail(90), name="Actual"))
    fig.add_trace(go.Scatter(x=test_df['timestamp'].tail(90), y=test_df['predicted'].tail(90), name="Predicted", line=dict(dash='dash')))
    fig.update_layout(title="Actual vs Predicted Energy Consumption (Last 90 Days of Test Set)", xaxis_title="Time", yaxis_title="Normalized Load")
    st.plotly_chart(fig, use_container_width=True)
    
    st.success("Model evaluation metrics (on Test Set):")
    mae = (test_df['energy_consumption'] - test_df['predicted']).abs().mean()
    st.metric("Mean Absolute Error (MAE)", f"{mae:.4f}")

elif page == "Interactive Prediction":
    st.header("🎮 Manual Parameter Input & Prediction")
    st.markdown("Adjust the weather and time parameters below to see how they impact predicted energy consumption.")

    # Select model
    selected_name = st.selectbox("Select Model", list(MODEL_MAP.keys()), key="manual_model")
    model_choice = MODEL_MAP[selected_name]
    model = joblib.load(f"models/{model_choice}_model.joblib")

    # Latest context from processed data for pre-filling
    latest_row = processed_df.iloc[-1].to_dict()

    col1, col2, col3 = st.columns(3)
    
    with col1:
        st.subheader("Weather Features")
        temp = st.slider("Mean Temperature (K)", 270.0, 320.0, float(latest_row['temperature']))
        wind = st.slider("Mean Wind Speed (m/s)", 0.0, 20.0, float(latest_row['wind_speed']))
        humidity = st.slider("Cloud Cover (0-1)", 0.0, 1.0, float(latest_row['humidity']))
        
    with col2:
        st.subheader("Temporal Features")
        target_date = st.date_input("Target Date", datetime.now())
        day_of_week = target_date.weekday()
        day_of_month = target_date.day
        month = target_date.month
        is_weekend = 1 if day_of_week >= 5 else 0
        
        st.info(f"Day: {target_date.strftime('%A')}, Month: {month}")

    with col3:
        st.subheader("Historical Context (Lags)")
        st.caption("Pre-filled with latest known values")
        lag_1 = st.number_input("Energy Lag (T-1)", value=float(latest_row['lag_1']))
        lag_7 = st.number_input("Energy Lag (T-7)", value=float(latest_row['lag_7']))
        
    # Prepare input for prediction
    # Get features names from training set to ensure correct order
    features = processed_df.drop(['energy_consumption', 'timestamp'], axis=1).columns.tolist()
    
    input_data = {}
    for f in features:
        if f == 'temperature': input_data[f] = temp
        elif f == 'wind_speed': input_data[f] = wind
        elif f == 'humidity': input_data[f] = humidity
        elif f == 'day_of_week': input_data[f] = day_of_week
        elif f == 'day_of_month': input_data[f] = day_of_month
        elif f == 'month': input_data[f] = month
        elif f == 'is_weekend': input_data[f] = is_weekend
        elif f == 'lag_1': input_data[f] = lag_1
        elif f == 'lag_7': input_data[f] = lag_7
        else:
            # For other features (rolling averages, etc.), use latest historical value
            input_data[f] = latest_row.get(f, 0.0)

    input_df: pd.DataFrame = pd.DataFrame([input_data])[features]

    if st.button("Predict Consumption"):
        prediction = float(model.predict(input_df)[0])
        st.metric("Predicted Energy Consumption", f"{prediction:.2f} GWh")
        
        # Performance context
        st.info(f"Note: This prediction is based on the **{selected_name}** model trained on Andhra Pradesh historical data.")

        # Visualization of prediction vs historical range
        st.subheader("📊 Prediction Context")
        
        # Calculate historical bounds for the gauge
        hist_min = float(processed_df['energy_consumption'].min())
        hist_max = float(processed_df['energy_consumption'].max())
        hist_avg = float(processed_df['energy_consumption'].mean())
        
        fig = go.Figure(go.Indicator(
            mode = "gauge+number+delta",
            value = prediction,
            domain = {'x': [0, 1], 'y': [0, 1]},
            title = {'text': "Predicted Load vs Historical Range (GWh)", 'font': {'size': 24}},
            delta = {'reference': hist_avg, 'increasing': {'color': "RebeccaPurple"}},
            gauge = {
                'axis': {'range': [None, hist_max * 1.1], 'tickwidth': 1, 'tickcolor': "darkblue"},
                'bar': {'color': "deepskyblue"},
                'bgcolor': "white",
                'borderwidth': 2,
                'bordercolor': "gray",
                'steps': [
                    {'range': [0, hist_avg * 0.8], 'color': 'rgba(0, 255, 0, 0.3)'},
                    {'range': [hist_avg * 0.8, hist_avg * 1.2], 'color': 'rgba(255, 255, 0, 0.3)'},
                    {'range': [hist_avg * 1.2, hist_max * 1.1], 'color': 'rgba(255, 0, 0, 0.3)'}
                ],
                'threshold': {
                    'line': {'color': "red", 'width': 4},
                    'thickness': 0.75,
                    'value': hist_max
                }
            }
        ))
        
        fig.update_layout(paper_bgcolor = "rgba(0,0,0,0)", font = {'color': "white", 'family': "Arial"})
        st.plotly_chart(fig, use_container_width=True)
        
        st.caption("🟢 Low Demand | 🟡 Normal Demand | 🔴 High Demand (relative to historical average)")
