import React from "react";
import "./ForecastCard.css";

function ForecastCard({ forecast }) {
  if (!forecast) return null;

  const { date, location, aqi, status, temperature, condition } = forecast;

  return (
    <div className="forecast-card">
      <h3 className="date">{date}</h3>
      <p className="para"><strong>Location:</strong> {location}</p>
      <p className="para"><strong>AQI:</strong> {aqi}</p>
      <p className="para"><strong>Status:</strong> {status}</p>
      <p className="para"><strong>Temperature:</strong> {temperature}°C</p>
      <p className="para"><strong>Condition:</strong> {condition}</p>

      {aqi > 150 && (
        <div className="warning">⚠ Poor Air Quality! Limit outdoor activities.</div>
      )}
    </div>
  );
}

export default ForecastCard;