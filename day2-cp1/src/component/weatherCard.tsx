import React from "react";
import type { WeatherData } from "../data/dummyData";

interface WeatherCardProps {
  weatherData: WeatherData;
}

// Mapping icon ke emoji untuk simplicity
const weatherIcons: { [key: string]: string } = {
  "01d": "☀️",
  "02d": "⛅",
  "10d": "🌧️",
  "11d": "⛈️",
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Thunderstorm: "⛈️",
  Sunny: "☀️",
};

const WeatherCard: React.FC<WeatherCardProps> = ({ weatherData }) => {
  const { name, main, weather, wind } = weatherData;
  const weatherIcon =
    weatherIcons[weather[0].icon] || weatherIcons[weather[0].main] || "🌈";

  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <h2 className="weather-card__city">{name}</h2>
        <div className="weather-card__temp">{Math.round(main.temp)}°C</div>
      </div>

      <div className="weather-card__body">
        <div className="weather-card__condition">
          <span className="weather-card__icon">{weatherIcon}</span>
          <span className="weather-card__description">
            {weather[0].description}
          </span>
        </div>

        <div className="weather-card__details">
          <div className="weather-card__detail">
            <span>Terasa seperti:</span>
            <span>{Math.round(main.feels_like)}°C</span>
          </div>
          <div className="weather-card__detail">
            <span>Kelembaban:</span>
            <span>{main.humidity}%</span>
          </div>
          <div className="weather-card__detail">
            <span>Tekanan:</span>
            <span>{main.pressure} hPa</span>
          </div>
          <div className="weather-card__detail">
            <span>Kecepatan Angin:</span>
            <span>{wind.speed} m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
