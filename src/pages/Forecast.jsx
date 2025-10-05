import React, { useState } from "react";
import ForecastCard from "../componets/ForecastCard";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  RadialBarChart, RadialBar, Legend, ResponsiveContainer
} from "recharts";
import "./Forecast.css";

const API_KEY = "2529aaae50d500ea16b7f5224cfa099b";

function Forecast() {
  const [city, setCity] = useState("");
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function fetchForecast(cityName) {
    setLoading(true);
    setError("");
    setForecast(null);

    try {
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();
      if (geoData.length === 0) throw new Error("City not found");

      const { lat, lon, name } = geoData[0];

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const weatherData = await weatherRes.json();

      const airRes = await fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );
      const airData = await airRes.json();

      const aqiValue = airData.list[0].main.aqi;
      const aqiMap = { 1: "Good", 2: "Fair", 3: "Moderate", 4: "Poor", 5: "Very Poor" };

      setForecast({
        date: new Date().toLocaleDateString(),
        location: name,
        aqi: aqiValue,
        status: aqiMap[aqiValue],
        temperature: weatherData.main.temp,
        condition: weatherData.weather[0].main,
      });
    } catch (err) {
      console.error(err);
      setError("Error fetching data.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (city.trim() !== "") fetchForecast(city);
  }

  // Chart data
  const aqiData = forecast
    ? [{ name: forecast.location, AQI: forecast.aqi }]
    : [];

  const tempData = forecast
    ? [{ name: "Temp °C", value: forecast.temperature }]
    : [];

  return (
    <div className="forecast-page">
      <h1>🔎 Search Weather & Air Quality</h1>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {forecast && (
        <>
          <ForecastCard forecast={forecast} />

          {/* AQI Bar Chart */}
          <h2>Air Quality Index</h2>
          <ResponsiveContainer width="90%" height={300}>
            <BarChart data={aqiData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Bar dataKey="AQI" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>

          
        </>
      )}

      <button className="but" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>
    </div>
  );
}

export default Forecast;
