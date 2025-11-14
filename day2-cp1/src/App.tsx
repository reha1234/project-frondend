import React, { useState, useEffect } from "react";
import SearchInput from "./component/searchInput";
import WeatherCard from "./component/weatherCard";
import { dummyWeatherData } from "./data/dummyData";
import type { WeatherData } from "./data/dummyData";
import "./App.css";

const App: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // API call dengan setTimeout
  useEffect(() => {
    if (!city.trim()) {
      setWeatherData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    // Simulasi delay network
    const timer = setTimeout(() => {
      try {
        const foundCity = dummyWeatherData.find((data) =>
          data.name.toLowerCase().includes(city.toLowerCase())
        );

        if (foundCity) {
          setWeatherData(foundCity);
          setError(null);
        } else {
          setWeatherData(null);
          setError(
            `Kota "${city}" tidak ditemukan. Coba Jakarta, Bandung, Surabaya, Yogyakarta, atau Bali.`
          );
        }
      } catch {
        setWeatherData(null);
        setError("Terjadi kesalahan saat memuat data");
      } finally {
        setLoading(false);
      }
    }, 800); // Simulasi loading 800ms

    return () => clearTimeout(timer);
  }, [city]);

  const handleCityChange = (value: string) => {
    setCity(value);
  };

  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">🌤️ Weather App</h1>
        <p className="app__subtitle">Cek cuaca dengan mudah</p>

        <div className="app__search">
          <SearchInput
            value={city}
            onChange={handleCityChange}
            placeholder="Cari kota (Jakarta, Bandung, Surabaya, etc)..."
          />
        </div>

        <div className="app__content">
          {loading && (
            <div className="loading">
              <div className="loading-spinner"></div>
              <p>Mencari data cuaca...</p>
            </div>
          )}

          {error && !loading && <div className="error">⚠️ {error}</div>}

          {weatherData && !loading && <WeatherCard weatherData={weatherData} />}

          {!weatherData && !loading && !error && city && (
            <div className="empty-state">
              🔍 Ketik nama kota untuk melihat cuaca
            </div>
          )}

          {!city && (
            <div className="initial-state">
              <div className="cities-list">
                <h3>Kota yang tersedia:</h3>
                <ul>
                  {dummyWeatherData.map((city) => (
                    <li key={city.id} onClick={() => setCity(city.name)}>
                      {city.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
