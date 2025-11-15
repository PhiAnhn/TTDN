// src/api/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true, // Gửi cookie (token)
});

// Interceptor: thêm Bearer token nếu có trong localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

export const getWeatherData = async (cityName) => {
    const response = await fetch(
      `http://localhost:5000/api/weather?city=${cityName}`
    );
    return response.json();
  };
  