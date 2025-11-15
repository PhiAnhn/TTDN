import { getWeatherData } from '../service/weatherService.js';

export const getWeather = async (req, res) => {
  const { city } = req.query;

  try {
    const data = await getWeatherData(city);
    res.json(data);
  } catch (error) {
    console.error('Weather API error:', error.message);
    res.status(400).json({ error: error.message });
  }
};