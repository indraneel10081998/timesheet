import axios from 'axios';

const token = () => localStorage.getItem('token');

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

http.interceptors.request.use((config) => {
  const value = token();
  if (value) config.headers.Authorization = `Bearer ${value}`;
  return config;
});
