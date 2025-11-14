import React, { useState, useEffect } from "react";
import SearchInput from "./components/SearchInput";
import WeatherCard from "./components/WeatherCard";
import { useDebounce } from "./hooks/useDebounce";
import { weatherApi } from "./services/weatherApi";
import { WeatherState } from "./types/weather";
import "./App.css";

const App: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weatherState, setWeatherState] = useState<WeatherState>({
    data: null,
    loading: false,
    error: null,
  });

  const debouncedCity = useDebounce(city, 500); // Debounce 500ms

  // Fetch weather data ketika debouncedCity berubah
  useEffect(() => {
    const fetchWeather = async () => {
      if (!debouncedCity.trim()) {
        setWeatherState({ data: null, loading: false, error: null });
        return;
      }

      setWeatherState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const data = await weatherApi.getWeatherByCity(debouncedCity);
        setWeatherState({ data, loading: false, error: null });
      } catch (error: any) {
        setWeatherState({
          data: null,
          loading: false,
          error: error.response?.data?.message || "Kota tidak ditemukan",
        });
      }
    };

    fetchWeather();
  }, [debouncedCity]);

  const handleCityChange = (value: string) => {
    setCity(value);
  };

  return (
    <div className="app">
      <div className="app__container">
        <h1 className="app__title">Weather App</h1>

        <div className="app__search">
          <SearchInput
            value={city}
            onChange={handleCityChange}
            placeholder="Cari kota..."
          />
        </div>

        <div className="app__content">
          {weatherState.loading && (
            <div className="loading">Memuat data cuaca...</div>
          )}

          {weatherState.error && (
            <div className="error">Error: {weatherState.error}</div>
          )}

          {weatherState.data && !weatherState.loading && (
            <WeatherCard weatherData={weatherState.data} />
          )}

          {!weatherState.data &&
            !weatherState.loading &&
            !weatherState.error &&
            city && (
              <div className="empty-state">
                Ketik nama kota untuk melihat cuaca
              </div>
            )}

          {!city && (
            <div className="empty-state">
              Masukkan nama kota di atas untuk memulai
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
