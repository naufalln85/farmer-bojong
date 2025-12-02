import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  const weatherData = data || {
    temperature: 28,
    condition: 'Cerah Berawan',
    humidity: 75,
    windSpeed: 12,
    rainfall: 20
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h3>🌤️ Cuaca Saat Ini</h3>
        <div className="weather-location">
          <span>📍</span> Bojongsoang, Bandung
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature">
          <span className="temp-value">{weatherData.temperature}</span>
          <span className="temp-unit">°C</span>
        </div>
        
        <div className="weather-condition">{weatherData.condition}</div>
        
        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-label">Kelembapan</span>
            <span className="detail-value">{weatherData.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Angin</span>
            <span className="detail-value">{weatherData.windSpeed} km/jam</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Hujan</span>
            <span className="detail-value">{weatherData.rainfall}mm</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;