import axios from 'axios';

const API_BASE = 'http://localhost:8000';

export const fetchHistorical = async (limit = 100) => {
    const response = await axios.get(`${API_BASE}/api/historical?limit=${limit}`);
    return response.data;
};

export const fetchForecast = async (modelType = 'lr') => {
    const response = await axios.get(`${API_BASE}/api/forecast/test-set?model_type=${modelType}`);
    return response.data;
};

export const fetchStats = async () => {
    const response = await axios.get(`${API_BASE}/api/stats`);
    return response.data;
};

export const runPrediction = async (modelType, data) => {
    const response = await axios.post(`${API_BASE}/api/predict/${modelType}`, data);
    return response.data;
};
