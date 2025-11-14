import React from "react";
import { WeatherData } from "../types/weather";

interface WeatherCardProps {
  weatherData: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weatherData }) => {
  const { name, main, weather, wind } = weatherData;

  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <h2 className="weather-card__city">{name}</h2>
        <div className="weather-card__temp">{Math.round(main.temp)}°C</div>
      </div>

      <div className="weather-card__body">
        <div className="weather-card__condition">
          <img
            src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
            alt={weather[0].description}
            className="weather-card__icon"
          />
          <span className="weather-card__description">
            {weather[0].description}
          </span>
        </div>

        <div className="weather-card__details">
          <div className="weather-card__detail">
            <span>Feels like:</span>
            <span>{Math.round(main.feels_like)}°C</span>
          </div>
          <div className="weather-card__detail">
            <span>Humidity:</span>
            <span>{main.humidity}%</span>
          </div>
          <div className="weather-card__detail">
            <span>Pressure:</span>
            <span>{main.pressure} hPa</span>
          </div>
          <div className="weather-card__detail">
            <span>Wind Speed:</span>
            <span>{wind.speed} m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
