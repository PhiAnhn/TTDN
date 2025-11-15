import fetch from 'node-fetch';

const API_KEY = process.env.API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';

export const getWeatherData = async (city) => {
  if (!city) throw new Error('City is required');

  const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&days=3`;

  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Weather API error:', response.status, errorText);
    throw new Error('Failed to fetch weather data from Weather API');
  }

  return await response.json();
};