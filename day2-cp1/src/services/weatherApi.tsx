import axios from "axios";
import { WeatherData } from "../types/weather";

const API_KEY = "your_api_key_here"; // Dapatkan dari https://openweathermap.org/
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const weatherApi = {
  async getWeatherByCity(city: string): Promise<WeatherData> {
    const response = await axios.get(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=id`
    );
    return response.data;
  },
};
