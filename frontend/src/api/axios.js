import axios from 'axios';

const instance = axios.create({
  // Set VITE_API_URL in a .env file for deployments; falls back to local dev
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5005/api',
});

// Add a request interceptor to include the token
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
