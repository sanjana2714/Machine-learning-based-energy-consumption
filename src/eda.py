import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os

def perform_eda(file_path='data/external/ap_merged_data.csv', output_dir='notebooks/eda_plots/ap'):
    """Performs exploratory data analysis on Andhra Pradesh data and saves plots."""
    df = pd.read_csv(file_path)
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    df.set_index('timestamp', inplace=True)
    
    os.makedirs(output_dir, exist_ok=True)
    
    # 1. Energy consumption trend over time
    plt.figure(figsize=(15, 6))
    df['energy_consumption'].plot(title='Andhra Pradesh Energy Consumption Over Time', color='blue')
    plt.ylabel('Consumption (GWh)')
    plt.savefig(f"{output_dir}/energy_trend.png")
    
    # 2. Monthly seasonality (boxplot)
    df['month'] = df.index.month
    plt.figure(figsize=(10, 6))
    sns.boxplot(x='month', y='energy_consumption', data=df)
    plt.title('Energy Consumption by Month (Andhra Pradesh)')
    plt.savefig(f"{output_dir}/monthly_seasonality.png")
    
    # 3. Weekly pattern (average by day of week)
    df['day_of_week'] = df.index.dayofweek
    plt.figure(figsize=(10, 6))
    df.groupby('day_of_week')['energy_consumption'].mean().plot(kind='bar', color='green')
    plt.title('Average Energy Consumption by Day of Week')
    plt.xticks(range(7), ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
    plt.savefig(f"{output_dir}/weekly_pattern.png")
    
    # 4. Correlation heatmap
    plt.figure(figsize=(12, 10))
    sns.heatmap(df.corr(), annot=False, cmap='coolwarm') # Annot=False as there are many columns
    plt.title('Feature Correlation Heatmap (AP Data)')
    plt.savefig(f"{output_dir}/correlation_heatmap.png")
    
    print(f"EDA plots for Andhra Pradesh saved in {output_dir}")

if __name__ == "__main__":
    perform_eda()
