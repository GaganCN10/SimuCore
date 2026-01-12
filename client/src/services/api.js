import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const runSimulation = async (configData) => {
  const response = await api.post('/simulate', configData);
  return response.data;
};

export const getAllSimulations = async (policy = null) => {
  const params = policy ? { policy } : {};
  const response = await api.get('/simulations', { params });
  return response.data;
};

export const getSimulationById = async (id) => {
  const response = await api.get(`/simulations/${id}`);
  return response.data;
};

export const deleteSimulation = async (id) => {
  const response = await api.delete(`/simulations/${id}`);
  return response.data;
};

export default api;
