import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>🌍 Air Quality & Weather App</h1>
        <p>
          Stay informed with real-time <strong>Weather Forecasts</strong> 🌦️ 
          and <strong>Air Quality Index (AQI)</strong> 🌫️ to make healthier 
          lifestyle choices every day.
        </p>
        <button className="start-btn" onClick={() => navigate("/forecast")}>
          🚀 Get Started
        </button>
      </header>

      {/* Features Section */}
      <section className="features">
        <h2>✨ What You’ll Get</h2>
        <div className="feature-cards">
          <div className="card">
            <h3>🌦️ Weather Updates</h3>
            <p>Check live temperature, conditions, and forecasts for any city worldwide.</p>
          </div>
          <div className="card">
            <h3>🌫️ Air Quality Insights</h3>
            <p>Get AQI levels with clear ratings from Good 👍 to Very Poor ❌.</p>
          </div>
          <div className="card">
            <h3>📍 Search by Location</h3>
            <p>Type a city name and instantly view its weather & AQI data.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>💡 Why This App?</h2>
        <p>
          Breathing clean air is vital for health. This app combines 
          <strong> OpenWeatherMap APIs </strong> to bring you the most accurate 
          weather & air quality data in one place.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>🌐 Data Source: OpenWeatherMap API</p>
        <p>⚡ Built with React & ❤️ by You</p>
      </footer>
    </div>
  );
}

export default Home;
