import express from 'express'
import fetch from 'node-fetch'
import cors from 'cors'
import cookieParser from 'cookie-parser';

import { config } from 'dotenv';
config();

const app = express();

app.use(cors({
  
})); 
app.use(express.json());
app.use(cookieParser());



// Weather
app.get('/api/weather', async (req, res) => {
  const { city } = req.query;
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${process.env.API_KEY}&q=${city}&days=3`
    );

    if (!response.ok) {
      console.error('Weather API responded with status:', response.status);
      return res
        .status(response.status)
        .json({ error: 'Failed to fetch weather data from Weather API' });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Weather API error:', error);
    res.status(500).json({ error: 'Error fetching weather data' });
  }
});